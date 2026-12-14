import "@fontsource-variable/inter/index.css";
import "./styles/main.css";
import { subjects } from "./config/subjects.js";
import { load, overview, units } from "./utils/content-loader.js";
import { match } from "./utils/search-engine.js";
import {
  esc,
  icon,
  badge,
  field,
  subjectCard,
  unitCard,
  crumbs,
  stat,
  total,
} from "./components.js";
const $ = (sel) => document.querySelector(sel),
  main = $("main");
const brand = "7th Semester ExamPrep";
$("header").innerHTML =
  `<div class="shell row"><a class="brand" href="#/"><img src="./book.svg" width="38" alt="">${brand}</a>
<a class="home" href="#/" aria-label="Home">${icon("House")}<span>Home</span></a>
<a class="lookup" href="#/search" aria-label="Search">${icon("Search")}<span>Search</span><kbd>/</kbd></a>
<button id="theme"></button></div>`;
function theme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme").innerHTML = icon(dark ? "Sun" : "Moon", 21);
  $("#theme").ariaLabel = dark ? "Use light mode" : "Use dark mode";
}
let preference;
try {
  preference = localStorage.getItem("theme");
} catch {}
theme(
  preference
    ? preference === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches,
);
$("#theme").onclick = () => {
  theme(document.documentElement.dataset.theme !== "dark");
  try {
    localStorage.setItem("theme", document.documentElement.dataset.theme);
  } catch {}
};
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.metaKey &&
    e.target.tagName !== "INPUT" &&
    !$("dialog").open
  ) {
    e.preventDefault();
    if (location.hash === "#/search") $("input").focus();
    else location.hash = "/search";
  }
});
$(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
let list = false,
  revision = 0;
function home() {
  main.innerHTML = `<section class="hero">
 <h1>7th Semester <em>ExamPrep</em></h1>
 <p>Your questions. Your answers. Your preparation.</p>
 <div class="stats">${stat("LibraryBig", subjects.length, "Subjects")}${stat("Layers", units.length, "Units")}${stat("MessageCircleQuestion", total(units), "Questions")}${stat("MessageSquareText", total(units, "answers"), "Answers")}</div>
 </section>
 <div class="heading row"><h2>Subjects</h2><div class="switch"><button aria-label="Grid view">${icon("LayoutGrid")}</button><button aria-label="List view">${icon("List")}</button></div></div>
 <div class="grid">${subjects.map(subjectCard).join("")}</div>`;
  function view() {
    $(".grid").classList.toggle("list", list);
    document.querySelectorAll(".switch button").forEach((b, i) => {
      b.ariaPressed = String(Boolean(i) === list);
      b.onclick = () => {
        list = !!i;
        view();
      };
    });
  }
  view();
}
function debounce(fn) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, 160);
  };
}
function searchPage(s) {
  main.innerHTML = s
    ? `${crumbs(s)}<div class="row title">${badge(s)}<div><small>${s.code} · ${total(s.units)} Questions</small><h1>${s.name}</h1></div></div>
 ${field("Search this subject")}<section id="browse"><h2>Units</h2><div class="grid">${s.units.map((u) => unitCard(s, u)).join("")}</div></section>`
    : `<nav><a href="#/">Home</a> / Search</nav><h1>Search all subjects</h1>${field("Search questions, answers, subjects or units")}`;
  main.insertAdjacentHTML("beforeend", '<div id="results"></div>');
  const input = $("input"),
    out = $("#results"),
    browse = $("#browse");
  if (!s) input.focus();
  let request = 0;
  input.oninput = debounce(async () => {
    const term = input.value.trim(),
      id = ++request;
    if (browse) browse.hidden = !!term;
    out.textContent = term ? "Searching…" : "";
    if (!term) return;
    const scope = (s ? [s] : subjects).flatMap((subject) =>
      subject.units.map((u) => ({ subject, u })),
    );
    const docs = await Promise.all(scope.map((x) => load(x.u)));
    if (id !== request || !out.isConnected) return;
    const rows = [];
    scope.forEach(({ subject, u }, j) =>
      docs[j]?.questions.forEach((q, i) => {
        const hit = match(subject, u, q, term);
        if (!hit) return;
        const pos = hit.excerpt.toLowerCase().indexOf(term.toLowerCase());
        const snippet =
          pos < 0
            ? esc(hit.excerpt)
            : esc(hit.excerpt.slice(0, pos)) +
              "<mark>" +
              esc(hit.excerpt.slice(pos, pos + term.length)) +
              "</mark>" +
              esc(hit.excerpt.slice(pos + term.length));
        rows.push(
          `<a class="card result" href="${u.url}/q/${i + 1}${hit.answer ? "/answer" : ""}"><small>${subject.name} · Unit ${u.roman} · ${esc(q.id)} · ${esc(q.marks)}</small><p>${hit.answer ? "Answer · " : ""}${snippet}</p></a>`,
        );
      }),
    );
    out.innerHTML =
      (docs.includes(null) ? "<p>Some units could not be loaded.</p>" : "") +
      (rows.length
        ? `<h2>${rows.length} results</h2>` + rows.join("")
        : "No matching questions found.");
  });
}
async function unitPage(s, u, target, expand, rev) {
  const [doc, { render, copy }] = await Promise.all([
    load(u),
    import("./utils/render.js"),
  ]);
  if (rev !== revision) return;
  const questions = doc?.questions || [];
  const marks = [...new Set(questions.map((q) => q.marks))].sort((a, b) =>
    a.localeCompare(b, "en", { numeric: true }),
  );
  main.innerHTML = `<section class="reader">${crumbs(s, u)}
 <small>${s.code} · ${u.count ?? "—"} Questions</small><h1>Unit ${u.roman}${u.title ? " — " + esc(u.title) : ""}</h1>
 <details id="notes" hidden><summary>Source notes</summary><div class="md"></div></details>
 ${doc?.warnings.length ? `<p class="warning">Check source formatting. <a href="./${u.path}">View Markdown</a></p>` : ""}
 <section id="tools" ${questions.length ? "" : "hidden"}>${field("Search this unit")}
 <div class="row filters"><button aria-pressed="true">All</button>${marks.map((m) => `<button aria-pressed="false">${esc(m)}</button>`).join("")}</div>
 <div class="row bulk"><span id="count"></span><button>Expand All Answers</button><button>Collapse All Answers</button></div></section>
 <div id="cards"></div><p id="empty">${doc ? "Content not yet available." : "Unable to load this unit. Please try again."}</p>
 <div class="row pager">${u.n > 1 ? `<a href="${s.units[u.n - 2].url}">${icon("ArrowLeft")} Previous Unit</a>` : ""}${u.n < 5 ? `<a class="next" href="${s.units[u.n].url}">Next Unit ${icon("ArrowRight")}</a>` : ""}</div></section>`;
  if (doc?.intro) {
    $("#notes").hidden = false;
    render($("#notes .md"), doc.intro, u.path);
  }
  if (!questions.length) return;
  const cards = questions.map((q, i) => {
    const el = document.createElement("article");
    el.className = "card";
    el.tabIndex = -1;
    el.innerHTML = `<div class="row"><strong>${esc(q.id)}.</strong><span class="marks">${esc(q.marks)}</span></div><div class="md question"></div>
 <button class="reveal" aria-expanded="false" aria-controls="a${i}"><span>Show Answer</span>${icon("ChevronDown")}</button>
 <section id="a${i}" hidden><small>ANSWER</small><div class="md"></div><button class="copyAnswer" ${q.answer ? "" : "hidden"}>Copy Answer</button></section>`;
    const btn = el.querySelector(".reveal"),
      body = el.querySelector("section"),
      copyBtn = el.querySelector(".copyAnswer");
    render(
      el.querySelector(".question"),
      q.question || "Question unavailable.",
      u.path,
    );
    let ready = false;
    function toggle(open) {
      if (open && !ready) {
        render(
          body.querySelector(".md"),
          q.answer || "Answer not yet available.",
          u.path,
        );
        ready = true;
      }
      body.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.firstChild.textContent = open ? "Hide Answer" : "Show Answer";
    }
    btn.onclick = () => toggle(body.hidden);
    copyBtn.onclick = () => copy(copyBtn, q.answer);
    $("#cards").append(el);
    return { el, q, toggle };
  });
  let active = 0;
  const filters = [...document.querySelectorAll(".filters button")];
  function filter() {
    const term = $("input").value;
    let n = 0;
    for (const { el, q } of cards) {
      el.hidden = !!(
        (active && marks[active - 1] !== q.marks) ||
        !match(s, u, q, term)
      );
      if (!el.hidden) n++;
    }
    $("#empty").hidden = !!n;
    $("#empty").textContent = "No matching questions found.";
    $("#count").textContent = n + " of " + questions.length;
    filters.forEach((b, i) => (b.ariaPressed = String(i === active)));
  }
  filters.forEach(
    (b, i) =>
      (b.onclick = () => {
        active = i;
        filter();
      }),
  );
  $("input").oninput = debounce(() => {
    if (revision === rev) filter();
  });
  document.querySelectorAll(".bulk button").forEach(
    (b, i) =>
      (b.onclick = () =>
        cards.forEach((c) => {
          if (!c.el.hidden) c.toggle(!i);
        })),
  );
  filter();
  const card = cards[Number(target) - 1];
  if (card) {
    if (expand) card.toggle(true);
    card.el.focus({ preventScroll: true });
    card.el.scrollIntoView({ block: "start" });
  }
}
async function route() {
  const rev = ++revision;
  const [, page, slug, kind, n, , target, expand] = location.hash.split("/");
  const s = subjects.find((x) => x.slug === slug),
    u = s?.units.find((x) => String(x.n) === n);
  document.title = (s ? s.name + " | " : "") + brand;
  $(".home").classList.toggle("current", !page);
  main.textContent = "Loading…";
  window.scrollTo(0, 0);
  if (page === "search") searchPage();
  else if (page === "subject" && s && kind === "unit" && u)
    await unitPage(s, u, target, expand === "answer", rev);
  else if (page === "subject" && s) searchPage(s);
  else home();
}
await overview();
window.addEventListener("hashchange", route);
await route();
