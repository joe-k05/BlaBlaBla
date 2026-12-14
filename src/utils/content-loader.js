import { parse } from "./markdown-parser.js";
import { subjects } from "../config/subjects.js";
const pending = new Map();
export const units = subjects.flatMap((s) => s.units);
async function read(path) {
  const res = await fetch("./" + path, { cache: "no-cache" });
  if (!res.ok || res.headers.get("content-type")?.includes("text/html"))
    throw Error(path + " unavailable");
  return res;
}
export function load(u) {
  if (!pending.has(u.path)) {
    const request = read(u.path)
      .then((r) => r.text())
      .then((raw) => {
        const doc = parse(raw, u.path);
        doc.warnings.forEach((w) => console.warn(w));
        Object.assign(u, {
          title: doc.title,
          count: doc.questions.length,
          answers: doc.questions.filter((q) => q.answer).length,
        });
        return doc;
      })
      .catch((e) => {
        pending.delete(u.path);
        console.warn(e.message);
        return null;
      });
    pending.set(u.path, request);
  }
  return pending.get(u.path);
}
export async function overview() {
  try {
    const counts = await (await read("catalog.json")).json();
    for (const u of units) Object.assign(u, counts[u.path]);
  } catch {
    await Promise.all(units.map(load));
  }
}
