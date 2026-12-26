// Storage Agent's own window (`sagent web`) on a local S3 server: a question with
// the commands behind the answer, and a change waiting for approval.
//   pnpm install && pnpm build                 (in the checkout)
//   pip install awscli 'moto[server]'          (aws and moto_server on PATH)
//   APP_REPO=../storage-agent-workbench OUT=/tmp/sa node scripts/captures/storage-agent.mjs
// The model is scripted here (an OpenAI-compatible server); the commands, their
// output and the approval are the app's own, run with the real `aws`.
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const app = resolve(process.env.APP_REPO ?? "../storage-agent-workbench", "dist/index.js");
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

// What the scripted model does for each question: commands, one step each, then its answer.
const script = {
  "Which buckets are public?": {
    commands: [
      "aws s3 ls",
      ["app-logs", "db-backups", "media-uploads"]
        .map(
          (name) =>
            `aws s3api get-public-access-block --bucket ${name} --query PublicAccessBlockConfiguration.BlockPublicPolicy`,
        )
        .join(" && "),
      "aws s3api get-public-access-block --bucket web-assets",
      "aws s3api get-bucket-policy --bucket web-assets --query Policy --output text",
    ],
    text: "Only web-assets is public. Its policy lets anyone read its objects, and no public access block is set to stop it.\n\nThe other three buckets block public policies.",
  },
  "Block public access on web-assets": {
    commands: [
      "aws s3api get-bucket-policy --bucket web-assets --query Policy --output text",
      "aws s3api put-public-access-block --bucket web-assets --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true",
    ],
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
  const { commands, text } = script[Object.keys(script).find((question) => asked.includes(question))];
  const command = commands[turn];
  const delta = command
    ? {
        role: "assistant",
        tool_calls: [
          {
            index: 0,
            id: `call_${last}_${turn}`,
            type: "function",
            function: { name: "bash", arguments: JSON.stringify({ command }) },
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
      { delta: {}, finish_reason: command ? "tool_calls" : "stop" },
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
  const blocked = "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true";
  for (const name of names.slice(0, 3))
    aws("s3api", "put-public-access-block", "--bucket", name, "--public-access-block-configuration", blocked);
  const policy = {
    Version: "2012-10-17",
    Statement: [{ Effect: "Allow", Principal: "*", Action: "s3:GetObject", Resource: "arn:aws:s3:::web-assets/*" }],
  };
  aws("s3api", "put-bucket-policy", "--bucket", "web-assets", "--policy", JSON.stringify(policy));

  agent = spawn("node", [app, "web", "--port", port, "--token", token], {
    cwd: work,
    env: {
      ...env,
      SAGENT_BASE_URL: `http://127.0.0.1:${model.address().port}/v1`,
      SAGENT_API_KEY: "scripted",
      SAGENT_MODEL: "compatible/demo-model",
    },
    stdio: ["ignore", "ignore", "inherit"],
  });
  await until(`${base}/api/health`);

  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  for (const [name, height, question, ready] of [
    ["read", 800, "Which buckets are public?", "Only web-assets is public."],
    ["change", 640, "Block public access on web-assets", "PERMISSION REQUIRED"],
  ]) {
    const page = await browser.newPage({ viewport: { width: 1280, height }, deviceScaleFactor: 2 });
    await page.goto(`${base}/#token=${token}`);
    await page.addStyleTag({ content: css });
    await page.fill("#prompt", question);
    await page.keyboard.press("Enter");
    await page.getByText(ready).first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(800);
    // The folder it works in is a temporary one; show it as a plain home folder.
    await page.evaluate((folder) => {
      document.activeElement?.blur?.();
      for (const node of document.querySelectorAll("aside div"))
        if (node.textContent === folder) node.textContent = "~/work";
    }, work);
    await page.screenshot({ path: join(out, `${name}.png`) });
    console.log(join(out, `${name}.png`));
    await page.close();
  }
} finally {
  await browser?.close();
  agent?.kill();
  store.kill();
  model.close();
  rmSync(home, { recursive: true, force: true });
}
process.exit(0);
