import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const workerDir = path.join(root, ".cloudflare/output/v1/workers/default");

const config = JSON.parse(await readFile(path.join(workerDir, "worker.config.json"), "utf8"));

const serverDir = path.join(root, "dist/server");

const clientDir = path.join(root, "dist/client");

await rm(serverDir, { force: true, recursive: true });

await rm(clientDir, { force: true, recursive: true });

await cp(path.join(workerDir, "bundle"), serverDir, { recursive: true });

await cp(path.join(workerDir, "assets"), clientDir, { recursive: true });

const wranglerConfig = {
  assets: { directory: "../client" },
  compatibility_date: config.compatibilityDate,
  main: "index.js",
  name: config.name,
  no_bundle: true,
  rules: [{ globs: ["**/*.js", "**/*.mjs"], type: "ESModule" }],
  upload_source_maps: true,
};

if (config.compatibilityFlags) {
  wranglerConfig.compatibility_flags = config.compatibilityFlags;
}

if (config.observability) {
  wranglerConfig.observability = config.observability;
}

await writeFile(
  path.join(serverDir, "wrangler.json"),
  `${JSON.stringify(wranglerConfig, null, 2)}\n`,
);

const redirectDir = path.join(root, ".wrangler/deploy");

await mkdir(redirectDir, { recursive: true });

await writeFile(
  path.join(redirectDir, "config.json"),
  `${JSON.stringify({
    auxiliaryWorkers: [],
    configPath: "../../dist/server/wrangler.json",
  })}\n`,
);

const ci = globalThis.process?.env?.CI;

if (ci === "true") {
  await rm(path.join(root, ".cloudflare/output/v1"), {
    force: true,
    recursive: true,
  });
}
