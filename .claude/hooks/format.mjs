// PostToolUse hook: formats the file Claude just edited with the project's Prettier.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const prettier = join(root, "node_modules/prettier/bin/prettier.cjs");
const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;

if (file && existsSync(prettier)) {
  const { status, stderr } = spawnSync(
    process.execPath,
    [prettier, "--write", "--ignore-unknown", file],
    { cwd: root, encoding: "utf8" },
  );

  if (status !== 0) {
    console.error(stderr);
    process.exit(1);
  }
}
