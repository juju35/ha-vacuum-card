// The former file name (dist/roborock-card.js) only loads the card: a resource that still points to it keeps working.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dist = new URL("../dist/", import.meta.url);

test("roborock-card.js loads vacuum-card.js of the same version", { skip: !existsSync(new URL("roborock-card.js", dist)) && "dist not built" }, () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const code = readFileSync(new URL("roborock-card.js", dist), "utf8");
  assert.ok(code.length < 500, `${code.length} characters`);
  assert.equal(code.match(/import\(["'`]([^"'`]+)["'`]\)/)?.[1], `./vacuum-card.js?v=${version}`);
});
