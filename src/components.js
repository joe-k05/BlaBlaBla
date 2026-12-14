import {
  Cpu,
  SquareTerminal,
  Scale,
  Atom,
  FlaskConical,
  Search,
  House,
  Moon,
  Sun,
  LayoutGrid,
  List,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Layers,
  MessageCircleQuestion,
  MessageSquareText,
  ChevronDown,
  LibraryBig,
} from "lucide";
const icons = {
  cpu: Cpu,
  terminal: SquareTerminal,
  scale: Scale,
  atom: Atom,
  flask: FlaskConical,
  Search,
  House,
  Moon,
  Sun,
  LayoutGrid,
  List,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Layers,
  MessageCircleQuestion,
  MessageSquareText,
  ChevronDown,
  LibraryBig,
};
export const icon = (k, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" aria-hidden="true">${icons[
    k
  ]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([a, b]) => a + '="' + b + '"')
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
export const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const total = (units, key = "count") =>
  units.every((u) => Number.isInteger(u[key]))
    ? units.reduce((n, u) => n + u[key], 0)
    : "—";
export const badge = (s) =>
  `<span class="badge ${s.color}">${icon(s.icon, 26)}</span>`;
export const stat = (k, n, label) =>
  `<span>${icon(k)} <b>${n}</b> ${label}</span>`;
export const field = (label) =>
  `<label class="field">${icon("Search", 20)}<input type="search" aria-label="${label}" placeholder="${label}"></label>`;
export const crumbs = (s, u) =>
  `<nav><a href="#/">Home</a> / ${u ? `<a href="${s.url}">${s.name}</a> / Unit ${u.roman}` : s.name}</nav>`;
export function subjectCard(s) {
  return `<a class="card subject ${s.color}" href="${s.url}">
<div class="row">${badge(s)}<span class="code">${s.code}</span><span class="arrow">${icon("ArrowRight", 19)}</span></div>
<h3>${s.name}</h3>
<div class="stats">${stat("Layers", s.units.length, "Units")}${stat("MessageCircleQuestion", total(s.units), "Questions")}</div></a>`;
}
export function unitCard(s, u) {
  return `<a class="card unit ${s.color}" href="${u.url}"><div class="row"><strong>Unit ${u.roman}</strong><span class="arrow">${icon("ArrowRight")}</span></div>
<h3>${esc(u.title || "")}</h3>
${u.count ? "" : `<p>${u.count === 0 ? "Content not yet available." : "Unable to load this unit. Please try again."}</p>`}
<div class="stats">${stat("MessageCircleQuestion", u.count ?? "—", "Questions")}${stat("MessageSquareText", u.answers ?? "—", "Answers")}</div>
<div class="open">${u.count ? "Available · " : ""}Open Unit ${icon("ArrowRight", 16)}</div></a>`;
}
