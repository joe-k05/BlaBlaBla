import { readFileSync, existsSync } from "node:fs";
import { subjects } from "../src/config/subjects.js";
import { parse } from "../src/utils/markdown-parser.js";
export function catalog(report = () => {}) {
  const result = {};
  for (const s of subjects)
    for (const u of s.units) {
      const path = "public/" + u.path;
      if (!existsSync(path)) {
        report(path + " missing");
        continue;
      }
      const doc = parse(readFileSync(path, "utf8"), path);
      doc.warnings.forEach(report);
      if (!doc.questions.length) report(path + " empty unit");
      if (
        (doc.code && doc.code !== s.code) ||
        (doc.number && ![u.roman, String(u.n)].includes(doc.number))
      )
        report(path + " check metadata");
      result[u.path] = {
        title: doc.title,
        count: doc.questions.length,
        answers: doc.questions.filter((q) => q.answer).length,
      };
    }
  return result;
}
