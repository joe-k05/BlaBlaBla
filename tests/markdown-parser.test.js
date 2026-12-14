import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse, unspecified } from "../src/utils/markdown-parser.js";
import { subjects } from "../src/config/subjects.js";
import { catalog } from "../scripts/catalog.js";
import { match } from "../src/utils/search-engine.js";
import MarkdownIt from "markdown-it";
import { mathPlugin, formula } from "../src/utils/math-renderer.js";
const fixture = readFileSync("tests/fixtures/technical.md", "utf8");
test("CRLF, metadata, different marks and non-sequential identifiers", () => {
  const d = parse(fixture.replace(/\r?\n/g, "\r\n"));
  assert.deepEqual(
    [d.subject, d.code, d.number, d.title],
    ["Test", "TEST", "1", "Test fixture"],
  );
  assert.deepEqual(
    d.questions.map((q) => [q.id, q.marks]),
    [
      ["Q7(b)", "13.5 Marks"],
      ["Q21", unspecified],
    ],
  );
  assert.equal(d.questions[1].answer, "");
  assert.match(d.warnings.join(" "), /Q21 missing answer/);
});
test("retains Markdown inside a long answer including structural lookalikes", () => {
  const text = fixture.replace("Nested", "Nested" + "a".repeat(50000));
  const [q] = parse(text).questions;
  assert.equal(
    q.answer,
    text
      .slice(
        text.indexOf("####"),
        text.lastIndexOf("[bad]") + "[bad](javascript:alert(1))".length,
      )
      .replaceAll("\r", ""),
  );
  assert.ok(q.question.includes("Ω"));
});
test("empty and malformed files retain readable content with diagnostics", () => {
  assert.equal(parse("").questions.length, 0);
  const d = parse("# Unit 2\n## Q13. 7 Marks\nText\n### Answer\nBody", "a.md");
  assert.equal(d.questions[0].question, "Text");
  assert.match(d.warnings[0], /a.md:2 Q13/);
  assert.equal(parse("Unexpected").intro, "Unexpected");
});
test("search scope and answer matches", () => {
  const s = subjects[0],
    u = s.units[0],
    q = parse(fixture).questions[0];
  for (const t of ["23ci71", "multiCORE", "Unit I", "Q7(b)", "Ω"])
    assert.ok(match(s, u, q, t));
  assert.ok(match(s, u, q, "nEsTeD").answer);
  assert.equal(match(s, u, q, "unmatched"), null);
});
test("all configured paths and independent marker counts agree", () => {
  const counts = catalog();
  assert.equal(subjects.length, 5);
  for (const s of subjects) {
    assert.equal(s.units.length, 5);
    for (const u of s.units) {
      const raw = readFileSync("public/" + u.path, "utf8");
      const d = parse(raw);
      assert.equal(counts[u.path].count, d.questions.length);
      assert.equal(
        counts[u.path].answers,
        d.questions.filter((q) => q.answer).length,
      );
      const headings =
        raw.replace(/^```[^]*?^```\s*$/gm, "").match(/^## Q\s*\d/gm) || [];
      assert.equal(headings.length, d.questions.length);
    }
  }
});
test("math delimiters, chemistry, matrices, quantum macros and invalid input", () => {
  const md = new MarkdownIt().use(mathPlugin);
  const math = md
    .parse(fixture, {})
    .flatMap((t) => t.children || [])
    .filter((t) => t.type === "math");
  assert.equal(math.length, 6);
  for (const token of math) assert.match(formula(token), /class="katex"/);
  assert.throws(() => formula({ markup: "$", content: "\\badcommand" }));
});
