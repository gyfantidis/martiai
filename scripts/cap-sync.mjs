// Syncs the Capacitor shells. One config file cannot hold two server URLs,
// so each platform is synced on its own with a local-dev default unless
// CAP_SERVER_URL is set (then both platforms use that origin).
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const capBin = path.join(root, "node_modules", ".bin", "cap");

const defaults = {
  ios: "http://localhost:3000",
  android: "http://10.0.2.2:3000",
};

const args = process.argv.slice(2);
const open = args.includes("--open");
const platform = args.find((a) => a === "ios" || a === "android");
if (args.some((a) => a !== "--open" && a !== "ios" && a !== "android")) {
  console.error("Usage: node scripts/cap-sync.mjs [ios|android] [--open]");
  process.exit(1);
}

const platforms = platform ? [platform] : ["ios", "android"];
const override = process.env.CAP_SERVER_URL?.trim() || "";

function run(capArgs, url) {
  const result = spawnSync(capBin, capArgs, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, CAP_SERVER_URL: url },
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

for (const name of platforms) {
  const url = override || defaults[name];
  console.log(`\n[cap] ${name} → ${url}\n`);
  run(["sync", name], url);
  if (open) run(["open", name], url);
}
