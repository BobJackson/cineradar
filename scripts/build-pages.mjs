#!/usr/bin/env node
/**
 * Builds a static GitHub Pages export (`out/`) while keeping full-stack
 * Next.js API routes (`src/app/api`) intact for local/server deployments.
 *
 * Usage:
 *   pnpm run build:pages
 *   NEXT_PUBLIC_BASE_PATH=/custom-repo pnpm run build:pages
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const backupDir = path.join(root, ".next-pages-api-tmp");
const outDir = path.join(root, "out");
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : "/cineradar";

let movedApi = false;

function restoreApi() {
  if (movedApi && fs.existsSync(backupDir) && !fs.existsSync(apiDir)) {
    fs.renameSync(backupDir, apiDir);
    movedApi = false;
  }
}

process.on("SIGINT", () => {
  restoreApi();
  process.exit(130);
});
process.on("SIGTERM", () => {
  restoreApi();
  process.exit(143);
});

try {
  if (fs.existsSync(backupDir)) {
    throw new Error(
      `Found leftover ${backupDir}. Please restore it to src/app/api before building.`
    );
  }

  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, backupDir);
    movedApi = true;
  }

  console.log(
    `[build:pages] Building static GitHub Pages bundle (basePath="${basePath || "/"}")...`
  );

  const res = spawnSync("pnpm", ["exec", "next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
  });

  if (res.status !== 0) {
    process.exitCode = res.status ?? 1;
  } else {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
    console.log(
      `[build:pages] Static export ready in ${outDir} (with .nojekyll).`
    );
  }
} finally {
  restoreApi();
}
