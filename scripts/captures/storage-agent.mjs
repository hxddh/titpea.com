// Storage Agent's own window (`sagent web`) on a local S3 server: its
// check of every bucket, which needs no model, and a change waiting for approval.
//   the release's own `sagent`, unpacked        (sagent-linux-x64.tar.gz)
//   pip install awscli 'moto[server]'          (aws and moto_server on PATH)
//   SAGENT=./sagent OUT=/tmp/sa node scripts/captures/storage-agent.mjs
// The model is scripted here (an OpenAI-compatible server); the check,
// the difference, the Terraform and the approval are the app's own.
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const app = resolve(process.env.SAGENT ?? "sagent");
const out = resolve(process.env.OUT ?? "/tmp/storage-agent");
const port = "7461";
const storePort = "7462";
const token = "capture";
const base = `http://127.0.0.1:${port}`;
// The app asks for the system's font; the site's Inter stands in for it, as on the other captures.
const fonts = "public/fonts";
const inter = readFileSync(
  join(
    fonts,
    readdirSync(fonts).find((name) => name.startsWith("inter-")),
  ),
).toString("base64");
const css = `@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${inter})}body{font-family:Inter,sans-serif!important}`;
mkdirSync(out, { recursive: true });

// A home of its own, so nothing of this computer's accounts is read or shown.
const home = mkdtempSync(join(tmpdir(), "storage-agent-"));
const work = join(home, "work");
mkdirSync(work);
writeFileSync(join(home, ".bash_profile"), `export PATH=${JSON.stringify(process.env.PATH)}\n`);
const env = {
  PATH: process.env.PATH,
  HOME: home,
  AWS_ENDPOINT_URL: `http://127.0.0.1:${storePort}`,
  AWS_ACCESS_KEY_ID: "test",
  AWS_SECRET_ACCESS_KEY: "test",
  AWS_DEFAULT_REGION: "us-east-1",
  NO_PROXY: "127.0.0.1",
};
const until = async (url) => {
  for (let i = 0; i < 75; i += 1) {
    const up = await fetch(url).then(
      (answer) => answer.ok,
      () => false,
    );
    if (up) return;
    await new Promise((wait) => setTimeout(wait, 200));
  }
  throw new Error(`${url} did not come up`);
};

// What the scripted model does for each question: one tool call, then its answer.
const blocked = { BlockPublicAcls: true, IgnorePublicAcls: true, BlockPublicPolicy: true, RestrictPublicBuckets: true };
const script = {
  "Block public access on web-assets": {
    tool: "propose_bucket_change",
    input: { bucket: "web-assets", kind: "public-access-block", proposed: blocked },
    text: "Done.",
  },
};
const model = createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) body += chunk;
  const { messages } = JSON.parse(body);
  const last = messages.map((message) => message.role).lastIndexOf("user");
  const turn = messages.slice(last + 1).filter((message) => message.role === "assistant").length;
  const asked = JSON.stringify(messages[last].content);
  const { tool, input, text } = script[Object.keys(script).find((question) => asked.includes(question))];
  const calling = turn === 0;
  const delta = calling
    ? {
        role: "assistant",
        tool_calls: [
          {
            index: 0,
            id: `call_${last}_${turn}`,
            type: "function",
            function: { name: tool, arguments: JSON.stringify(input) },
          },
        ],
      }
    : { role: "assistant", content: text };
  const chunk = (choice, usage) =>
    `data: ${JSON.stringify({ id: "capture", object: "chat.completion.chunk", created: 0, model: "demo-model", choices: [{ index: 0, ...choice }], ...usage })}\n\n`;
  response.writeHead(200, { "content-type": "text/event-stream" });
  response.write(chunk({ delta, finish_reason: null }));
  response.write(
    chunk(
      { delta: {}, finish_reason: calling ? "tool_calls" : "stop" },
      { usage: { prompt_tokens: 900, completion_tokens: 80, total_tokens: 980 } },
    ),
  );
  response.end("data: [DONE]\n\n");
});
await new Promise((ready) => model.listen(0, "127.0.0.1", ready));

const store = spawn("moto_server", ["-H", "127.0.0.1", "-p", storePort], { env, stdio: "ignore" });
let agent;
let browser;
try {
  await until(`${env.AWS_ENDPOINT_URL}/moto-api/`);
  const aws = (...args) => execFileSync("aws", args, { env, stdio: ["ignore", "ignore", "inherit"] });
  const names = ["app-logs", "db-backups", "media-uploads", "web-assets"];
  for (const name of names) aws("s3api", "create-bucket", "--bucket", name);
  const flags = Object.keys(blocked)
    .map((flag) => `${flag}=true`)
    .join();
  for (const name of names) {
    aws(
      "s3api",
      "put-bucket-encryption",
      "--bucket",
      name,
      "--server-side-encryption-configuration",
      JSON.stringify({ Rules: [{ ApplyServerSideEncryptionByDefault: { SSEAlgorithm: "AES256" } }] }),
    );
    aws(
      "s3api",
      "put-bucket-ownership-controls",
      "--bucket",
      name,
      "--ownership-controls",
      JSON.stringify({ Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }] }),
    );
    if (name !== "web-assets")
      aws("s3api", "put-public-access-block", "--bucket", name, "--public-access-block-configuration", flags);
  }
  // The logs move to a cheaper class with no minimum size: small files then cost more.
  const cleanUp = {
    ID: "clean-up",
    Status: "Enabled",
    Filter: { Prefix: "" },
    AbortIncompleteMultipartUpload: { DaysAfterInitiation: 7 },
  };
  const archive = {
    ID: "archive-logs",
    Status: "Enabled",
    Filter: { Prefix: "" },
    Transitions: [{ Days: 30, StorageClass: "STANDARD_IA" }],
  };
  for (const name of names)
    aws(
      "s3api",
      "put-bucket-lifecycle-configuration",
      "--bucket",
      name,
      "--lifecycle-configuration",
      JSON.stringify({ Rules: name === "app-logs" ? [archive, cleanUp] : [cleanUp] }),
    );
  const policy = {
    Version: "2012-10-17",
    Statement: [{ Effect: "Allow", Principal: "*", Action: "s3:GetObject", Resource: "arn:aws:s3:::web-assets/*" }],
  };
  aws("s3api", "put-bucket-policy", "--bucket", "web-assets", "--policy", JSON.stringify(policy));

  // The check runs with no model set; the change is asked of the scripted one.
  const start = async (model) => {
    agent = spawn(app, ["web", "--port", port, "--token", token, "--no-open"], {
      cwd: work,
      env: { ...env, ...model },
      stdio: ["ignore", "ignore", "inherit"],
    });
    await until(`${base}/api/health`);
  };
  const scripted = {
    SAGENT_BASE_URL: `http://127.0.0.1:${model.address().port}/v1`,
    SAGENT_API_KEY: "scripted",
    SAGENT_MODEL: "compatible/demo-model",
  };

  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  for (const [name, height, question, ready] of [
    ["audit", 800, null, "Health"],
    ["change", 800, "Block public access on web-assets", "Allow & Apply"],
  ]) {
    await start(question ? scripted : {});
    const page = await browser.newPage({ viewport: { width: 1280, height }, deviceScaleFactor: 2 });
    await page.goto(`${base}/#token=${token}`);
    await page.addStyleTag({ content: css });
    if (question) {
      await page.fill("#prompt", question);
      await page.keyboard.press("Enter");
    } else await page.click("#runAuditBtn");
    await page.getByText(ready).first().waitFor({ timeout: 15000 });
    // The note in the corner goes away by itself.
    await page.waitForTimeout(6000);
    // The folder it works in is a temporary one; show it as a plain home folder.
    await page.evaluate((folder) => {
      document.activeElement?.blur?.();
      for (const node of document.querySelectorAll("aside div"))
        if (node.textContent === folder) node.textContent = "~/work";
      document.querySelector("#stream").scrollTop = 0;
    }, work);
    // The change is taken from close up: the conversation, without the bars around it.
    const { x, y, width: wide, height: high } = await page.locator("#stream").boundingBox();
    const clip = question ? { x, y, width: wide, height: high } : undefined;
    await page.screenshot({ path: join(out, `${name}.png`), clip });
    console.log(join(out, `${name}.png`));
    await page.close();
    const stopped = new Promise((done) => agent.once("exit", done));
    agent.kill();
    await stopped;
  }
} finally {
  await browser?.close();
  agent?.kill();
  store.kill();
  model.close();
  rmSync(home, { recursive: true, force: true });
}
process.exit(0);
