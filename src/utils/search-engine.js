export const normalize = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
export function match(s, u, q, term) {
  const needle = normalize(term);
  const field = [
    q.question,
    q.answer,
    q.id,
    s.name,
    s.code,
    u.title,
    "Unit " + u.n,
    "Unit " + u.roman,
  ].findIndex((v) => normalize(v || "").includes(needle));
  if (field < 0) return null;
  const text = (field === 1 ? q.answer : q.question).replace(/\s+/g, " ");
  const start = Math.max(0, text.toLowerCase().indexOf(needle) - 55);
  return {
    answer: field === 1,
    excerpt:
      (start ? "…" : "") +
      text.slice(start, start + 180) +
      (text.length > start + 180 ? "…" : ""),
  };
}
