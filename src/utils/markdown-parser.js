import MarkdownIt from "markdown-it";
const md = new MarkdownIt();
export const unspecified = "Marks Not Specified";
export function parse(raw, file = "Markdown") {
  const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/);
  const doc = { questions: [], warnings: [], title: "", intro: "" };
  const warn = (i, msg) => doc.warnings.push(`${file}:${i + 1} ${msg}`);
  const sections = [],
    rules = new Set(),
    metadata = new Set();
  const tokens = md.parse(lines.join("\n"), {});
  for (const [k, t] of tokens.entries()) {
    if (t.level !== 0) continue;
    if (t.type === "hr") {
      rules.add(t.map[0]);
      continue;
    }
    if (t.type !== "heading_open") continue;
    const [start, end] = t.map,
      txt = tokens[k + 1].content.trim();
    const named = txt.match(
      /^(.+?)\s*(?:\(|—\s*)(23[A-Z0-9]+)\)?(?: — Model Answers)?$/,
    );
    if (!sections.length && named) {
      doc.subject = named[1];
      doc.code = named[2];
    }
    const unit = txt.match(/^unit\s+(\d+|[ivx]+)\b\s*[:–—-]?\s*(.*)$/i);
    const q = txt.match(/^(Q\s*\d\S*?)(?:\.)?(?:\s+|(?=\[)|$)(.*)$/i);
    if (t.tag === "h2" && q) {
      const marks = q[2].replace(/^\[(.*)\]$/, "$1").trim();
      sections.push({ start, end, id: q[1], marks: marks || unspecified });
      if (!marks) warn(start, q[1] + " missing marks");
    } else if (t.tag === "h3" && /^(question|answer)$/i.test(txt)) {
      const s = sections.at(-1),
        key = txt.toLowerCase();
      if (!s || s[key]) warn(start, "Unexpected " + txt + " heading");
      else s[key] = { start, end };
    } else if (!sections.length && unit) {
      doc.number = unit[1];
      doc.title = unit[2];
      metadata.add(start);
    } else if (!sections.length && /^subject:/i.test(txt)) {
      doc.subject = txt.replace(/^subject:\s*/i, "");
      metadata.add(start);
    } else if (t.tag === "h2" && /^Q[\d\s]/i.test(txt))
      warn(start, "Malformed question heading");
  }
  function body(a, b) {
    return lines
      .slice(a, b)
      .join("\n")
      .replace(/^(?:[ \t]*\n)+|\s+$/g, "");
  }
  const group = /^\*\*.+? Marks? Questions\*\*\s*$/i;
  doc.intro = lines
    .slice(0, sections[0]?.start ?? lines.length)
    .filter((l, i) => {
      if (/^Subject Code:/i.test(l)) {
        doc.code = l.split(":")[1].trim();
        return false;
      }
      return !metadata.has(i) && !group.test(l);
    })
    .join("\n")
    .trim();
  if (!sections.length && doc.intro)
    warn(0, "Unrecognized content outside questions");
  for (const [i, s] of sections.entries()) {
    let b = sections[i + 1]?.start ?? lines.length;
    while (b > s.end && !lines[b - 1].trim()) b--;
    if (group.test(lines[b - 1])) {
      b--;
      while (b > s.end && !lines[b - 1].trim()) b--;
    }
    if (rules.has(b - 1)) b--;
    const { id, marks, question: q, answer: a } = s;
    const malformed = !q || body(s.end, q.start) || (a && q.start > a.start);
    if (malformed) warn(s.start, id + " check Question section");
    const question = body(malformed ? s.end : q.end, a?.start ?? b);
    const answer = a ? body(a.end, b) : "";
    if (!question) warn(s.start, id + " empty question");
    if (!answer) warn(s.start, id + " missing answer");
    doc.questions.push({ id, marks, question, answer });
  }
  return doc;
}
