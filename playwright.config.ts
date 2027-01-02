import { registerHooks } from "node:module";
import { defineConfig, devices } from "@playwright/test";

// 期待値に使う src/data/profile.ts が画像を import するので、Node でも読めるようにする
registerHooks({
  load(url, context, nextLoad) {
    if (/\.(?:avif|gif|jpe?g|png|svg|webp)$/u.test(url)) {
      return {
        format: "module",
        shortCircuit: true,
        source: `export default ${JSON.stringify({ src: url })}`,
      };
    }
    return nextLoad(url, context);
  },
});

// pnpm dev (4321) や pnpm preview (8787) を立てたままでも実行できるよう、別のポートにする
const origin = "http://127.0.0.1:4331";
const { hostname, port } = new URL(origin);
const inCI = Boolean(process.env["CI"]);

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: true,
  reporter: [["list"], ["html", { open: "never" }], ...(inCI ? [["github"] as const] : [])],
  use: { baseURL: origin, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "iphone", use: { ...devices["iPhone 17"] } },
  ],
  webServer: {
    // 既定の inspector のポートは、同時に動くほかの wrangler と取り合う
    command: `pnpm build && pnpm exec wrangler dev --ip ${hostname} --port ${port} --inspector-port 0`,
    url: origin,
    timeout: 120_000,
    // 別の worktree の古いビルドを見ないよう、自分で立てたものだけを使う
    reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
  },
});
