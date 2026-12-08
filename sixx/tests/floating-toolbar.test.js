import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../frontend/src/utils/floatingToolbar.ts", import.meta.url), "utf8");
const exported = {};
runInNewContext(
  ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText,
  { exports: exported },
);
const { getFloatingToolbarTop } = exported;
const place = (containerTop, containerBottom) =>
  getFloatingToolbarTop({ visibleTop: 64, containerTop, containerBottom, toolbarHeight: 52 });

test("toolbar stays in the page flow while the editor top is visible", () => {
  assert.equal(place(200, 2400), null);
  assert.equal(place(64, 2400), null);
});

test("toolbar pins just under the admin header once the editor top scrolls away", () => {
  assert.equal(place(63, 2400), 64);
  assert.equal(place(-1800, 900), 64);
});

test("toolbar is released at the bottom of the editor instead of hanging below it", () => {
  assert.equal(place(-2000, 100), 48);
  assert.equal(place(-2000, 116), 64);
});

test("toolbar is not pinned once the editor has fully scrolled past", () => {
  assert.equal(place(-3000, 64), null);
  assert.equal(place(-3000, 10), null);
});
