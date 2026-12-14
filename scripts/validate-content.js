import { catalog } from "./catalog.js";
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";
import MarkdownIt from "markdown-it";
import { mathPlugin, formula } from "../src/utils/math-renderer.js";
const md = new MarkdownIt().use(mathPlugin);
let warnings = 0,
  missing = 0;
function warn(msg) {
  warnings++;
  console.warn(msg);
}
const counts = catalog(warn);
for (const path of Object.keys(counts)) {
  const file = "public/" + path;
  for (const t of md.parse(readFileSync(file, "utf8"), {})) {
    for (const child of t.children || []) {
      if (child.type === "image") {
        const target = resolve(dirname(file), decodeURI(child.attrGet("src")));
        if (!existsSync(target)) {
          missing++;
          warn(
            file + ":" + (t.map[0] + 1) + " missing " + relative(".", target),
          );
        }
      }
      if (child.type === "math")
        try {
          formula(child);
        } catch (e) {
          warn(file + ":" + (t.map[0] + 1) + " " + e.message);
        }
    }
  }
}
const sum = (key) => Object.values(counts).reduce((a, u) => a + u[key], 0);
console.log(
  Object.keys(counts).length,
  "files,",
  sum("count"),
  "questions,",
  sum("answers"),
  "answers,",
  warnings,
  "warnings including",
  missing,
  "missing images",
);
