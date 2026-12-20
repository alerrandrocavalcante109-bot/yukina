"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const ignored = new Set(["node_modules", ".git", "tests", "test"]);

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return ignored.has(entry.name) ? [] : sourceFiles(full);
    return entry.isFile() && entry.name.endsWith(".js") ? [full] : [];
  });
}

test("interaction responses do not use the deprecated ephemeral option", () => {
  const violations = [];
  for (const file of sourceFiles(root)) {
    const source = fs.readFileSync(file, "utf8");
    if (/\bephemeral\s*:/.test(source)) violations.push(path.relative(root, file));
  }
  assert.deepEqual(violations, []);
});
