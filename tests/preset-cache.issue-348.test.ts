import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ESLint, type Linter } from "eslint";
import { afterEach, describe, expect, it } from "vitest";
import plugin from "../src/index.js";

// https://github.com/baseballyama/eslint-plugin-postgresql/issues/348
// `eslint --cache` serializes the resolved config. A parser without `meta`
// makes ESLint abort with "The requested operation requires ESLint to
// serialize configuration data".

const presets = ["recommended", "stylistic", "all"] as const;

const dirs: string[] = [];

afterEach(() => {
  for (const dir of dirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("preset parsers support eslint --cache (#348)", () => {
  for (const preset of presets) {
    it(`lints with cache enabled using configs.${preset}`, async () => {
      const dir = mkdtempSync(
        join(tmpdir(), "eslint-plugin-postgresql-cache-"),
      );
      dirs.push(dir);
      writeFileSync(join(dir, "query.sql"), "SELECT 1;\n");
      const cacheLocation = join(dir, ".eslintcache");

      const config = plugin.configs?.[preset];
      expect(config).toBeDefined();

      const eslint = new ESLint({
        cwd: dir,
        cache: true,
        cacheLocation,
        overrideConfigFile: true,
        overrideConfig: [
          { files: ["**/*.sql"], ...config } as unknown as Linter.Config,
        ],
      });

      const results = await eslint.lintFiles([join(dir, "query.sql")]);
      expect(results).toHaveLength(1);
      expect(results[0]?.messages.filter((m) => m.fatal)).toEqual([]);
      expect(existsSync(cacheLocation)).toBe(true);

      // A second run reads the cache written by the first run.
      const again = await eslint.lintFiles([join(dir, "query.sql")]);
      expect(again).toHaveLength(1);
    });
  }

  for (const preset of presets) {
    it(`gives the configs.${preset} parser a meta name and version`, () => {
      const config = plugin.configs?.[preset] as
        | {
            languageOptions?: {
              parser?: { meta?: { name?: unknown; version?: unknown } };
            };
          }
        | undefined;
      const meta = config?.languageOptions?.parser?.meta;
      expect(typeof meta?.name).toBe("string");
      expect(typeof meta?.version).toBe("string");
    });
  }
});
