// Storage Agent's own window (`sagent serve`) on its own S3 emulator: a question,
// the reads behind the answer, and the change it proposes, waiting for approval.
//   pnpm install && pnpm build   (in the checkout)
//   APP_REPO=../storage-agent-workbench OUT=/tmp/sa node scripts/captures/storage-agent.mjs
// The model is scripted here (an OpenAI-compatible server); the reads, the plan
// and the simulation are the app's own.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const packages = join(resolve(process.env.APP_REPO ?? "../storage-agent-workbench"), "packages");
const out = resolve(process.env.OUT ?? "/tmp/storage-agent");
const port = "7461";
const token = "capture";
const base = `http://127.0.0.1:${port}`;
mkdirSync(out, { recursive: true });

const blocked = { BlockPublicAcls: true, IgnorePublicAcls: true, BlockPublicPolicy: true, RestrictPublicBuckets: true };
const publicRead = JSON.stringify({
  Version: "2012-10-17",
  Statement: [
    {
      Sid: "PublicRead",
      Effect: "Allow",
      Principal: "*",
      Action: "s3:GetObject",
      Resource: "arn:aws:s3:::web-assets/*",
    },
  ],
});
const { startS3Emulator } = await import(pathToFileURL(join(packages, "bench/dist/emulator.js")).href);
const store = await startS3Emulator({
  buckets: [
    { name: "app-logs", publicAccessBlock: blocked },
    { name: "db-backups", publicAccessBlock: blocked },
    { name: "media-uploads", publicAccessBlock: blocked },
    { name: "web-assets", policy: publicRead },
  ],
});

const call = (id, name, args) => ({ id, type: "function", function: { name, arguments: JSON.stringify(args) } });
const read = (id, operation, bucket) =>
  call(id, "storage_read", { action: "call", service: "s3", operation, params: bucket ? { Bucket: bucket } : {} });

// What the scripted model says, turn by turn, for each of the two questions.
const columns = ["bucket", "block public access", "policy", "public"];
const table = [
  ["web-assets", "not set", "Principal * may GetObject", "yes"],
  ["app-logs", "all four on", "none", "no"],
  ["db-backups", "all four on", "none", "no"],
  ["media-uploads", "all four on", "none", "no"],
].map((row) => Object.fromEntries(columns.map((column, i) => [column, row[i]])));
const script = {
  "Which buckets are public?": [
    { calls: [read("b1", "ListBuckets")] },
    {
      calls: ["app-logs", "db-backups", "media-uploads", "web-assets"].map((name, i) =>
        read(`p${i + 1}`, "GetPublicAccessBlock", name),
      ),
    },
    { calls: [read("w1", "GetBucketPolicy", "web-assets")] },
    {
      calls: [
        call("v1", "render_view", {
          kind: "table",
          title: "Public access, bucket by bucket",
          subtitle: "4 buckets on test-s3",
          data: { columns, rows: table },
        }),
      ],
    },
    {
      text: "**web-assets is public.** Its bucket policy lets anyone read its objects, and no public access block is set to stop it (#ev-w1).\n\nThe other three buckets have all four public access settings on.",
    },
  ],
  "Block public access on web-assets": [
    {
      calls: [read("c1", "GetPublicAccessBlock", "web-assets"), read("c2", "GetBucketPolicy", "web-assets")],
    },
    {
      calls: [
        call("c3", "propose_change", {
          action: "propose_plan",
          title: "Block public access on web-assets",
          summary: "Block public access on web-assets",
          steps: [
            {
              service: "s3",
              operation: "PutPublicAccessBlock",
              input: { Bucket: "web-assets", PublicAccessBlockConfiguration: blocked },
              reason: "Turn on all four public access settings, so the policy no longer opens the bucket.",
            },
          ],
        }),
      ],
    },
    { text: "I read the setting now and proposed one step. Nothing has changed yet." },
  ],
};
const model = createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) body += chunk;
  const { messages } = JSON.parse(body);
  const last = messages.map((message) => message.role).lastIndexOf("user");
  const turn = messages.slice(last + 1).filter((message) => message.role === "assistant").length;
  const asked = JSON.stringify(messages[last].content);
  const question = Object.keys(script).find((text) => asked.includes(text));
  const said = script[question]?.[turn] ?? { text: "ok" };
  const message = {
    role: "assistant",
    content: said.text ?? null,
    ...(said.calls ? { tool_calls: said.calls } : {}),
  };
  response.writeHead(200, { "content-type": "application/json" });
  response.end(
    JSON.stringify({
      id: "capture",
      choices: [{ index: 0, finish_reason: said.calls ? "tool_calls" : "stop", message }],
      usage: { prompt_tokens: 900, completion_tokens: 80, total_tokens: 980 },
    }),
  );
});
await new Promise((ready) => model.listen(0, "127.0.0.1", ready));

const data = mkdtempSync(join(tmpdir(), "storage-agent-"));
const app = spawn(
  "node",
  [join(packages, "cli/dist/index.js"), "serve", "--port", port, "--token", token, "--no-watch"],
  {
    env: {
      PATH: process.env.PATH,
      HOME: data,
      SAGENT_DATA_DIR: data,
      SAGENT_PROVIDER: "compatible",
      SAGENT_BASE_URL: `http://127.0.0.1:${model.address().port}/v1`,
      SAGENT_API_KEY: "scripted",
      SAGENT_MODEL: "demo-model",
    },
    stdio: ["ignore", "ignore", "inherit"],
  },
);
let browser;
try {
  for (let i = 0; i < 50; i += 1) {
    const up = await fetch(`${base}/v1/health`).then(
      (answer) => answer.ok,
      () => false,
    );
    if (up) break;
    await new Promise((wait) => setTimeout(wait, 200));
  }
  const added = await fetch(`${base}/v1/accounts`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      name: "test-s3",
      kind: "minio",
      env: "dev",
      endpoint: store.endpoint,
      region: "us-east-1",
      auth: "static",
      allowControlPlaneChanges: true,
      accessKeyId: "test",
      secretAccessKey: "testtest",
      forcePathStyle: true,
    }),
  });
  if (!added.ok) throw new Error(`the test store was refused: ${added.status} ${await added.text()}`);

  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  for (const [name, question] of [
    ["read", "Which buckets are public?"],
    ["change", "Block public access on web-assets"],
  ]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
    await page.goto(`${base}/#token=${token}`);
    await page.fill("textarea", question);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3500);
    if (name === "change") {
      await page.getByRole("button", { name: /^Steps/ }).click();
      await page.getByRole("button", { name: "Simulate Impact" }).click();
      await page.getByText("Pre-Apply Impact Simulation").waitFor();
    }
    await page.evaluate(() => {
      document.activeElement?.blur?.();
      document.querySelector(".stream").scrollTop = 0;
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(out, `${name}.png`) });
    console.log(join(out, `${name}.png`));
    await page.close();
  }
} finally {
  await browser?.close();
  app.kill();
  model.close();
  await store.close();
  rmSync(data, { recursive: true, force: true });
}
process.exit(0);
