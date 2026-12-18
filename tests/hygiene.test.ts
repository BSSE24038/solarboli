import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

function walkTsFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkTsFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

test("Group K: Repo hygiene & design guardrails", () => {
  // 1. .gitignore contains .env*
  const gitignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
  assert.match(gitignore, /\.env\*/, ".gitignore must include .env*");

  const srcFiles = walkTsFiles(SRC_DIR);

  // 2. Only src/lib/supabase/server.ts (and optional server comments) may reference SUPABASE_SERVICE_ROLE_KEY
  const allowedServiceKeyFiles = new Set([
    path.normalize(path.join(SRC_DIR, "lib", "supabase", "server.ts")),
    path.normalize(path.join(SRC_DIR, "app", "actions.ts")),
  ]);

  for (const file of srcFiles) {
    const norm = path.normalize(file);
    const content = fs.readFileSync(file, "utf8");

    if (
      content.includes("SUPABASE_SERVICE_ROLE_KEY") &&
      !allowedServiceKeyFiles.has(norm)
    ) {
      assert.fail(`Unexpected SUPABASE_SERVICE_ROLE_KEY reference in ${norm}`);
    }

    // 3. No "use client" file imports server-only modules
    const trimmed = content.trimStart();
    if (trimmed.startsWith('"use client"') || trimmed.startsWith("'use client'")) {
      assert.equal(
        /from\s+["']server-only["']|import\s+["']server-only["']|@\/lib\/supabase\/server|@\/lib\/rate-limit|@\/lib\/demo-mode/.test(
          content,
        ),
        false,
        `Client component ${norm} must not import server-only modules`,
      );
    }

    // 4. Never combine font-bold|font-semibold|font-medium with font-editorial (Instrument Serif)
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (
        line.includes("font-editorial") &&
        /\b(font-bold|font-semibold|font-medium)\b/.test(line)
      ) {
        assert.fail(
          `Serif weight violation at ${norm}:${i + 1}: ${line.trim()}`,
        );
      }

      // 5. Gold color class/variable never used as TEXT color on small text
      if (
        /\btext-(gold|sun-gold)\b|color:\s*var\(--(gold|sun-gold)\)/.test(
          line,
        ) &&
        !line.includes("svg") &&
        !norm.endsWith(".css")
      ) {
        assert.fail(
          `Gold text color violation at ${norm}:${i + 1}: ${line.trim()}`,
        );
      }
    }
  }
});
