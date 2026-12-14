import MarkdownIt from "markdown-it";
import DOMPurify from "dompurify";
import { mathPlugin, formula } from "./math-renderer.js";
import "katex/dist/katex.min.css";
import hljs from "highlight.js/lib/core";
import cpp from "highlight.js/lib/languages/cpp";
import c from "highlight.js/lib/languages/c";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import bash from "highlight.js/lib/languages/bash";
import json from "highlight.js/lib/languages/json";
for (const [key, fn] of Object.entries({
  c,
  cpp,
  java,
  javascript,
  python,
  bash,
  json,
}))
  hljs.registerLanguage(key, fn);
hljs.registerAliases(["cuda", "openmp"], { languageName: "cpp" });
const md = new MarkdownIt({
  highlight: (code, language) =>
    language && hljs.getLanguage(language)
      ? hljs.highlight(code, { language }).value
      : "",
}).use(mathPlugin);
const esc = md.utils.escapeHtml;
md.renderer.rules.image = (tokens, i, options, env) => {
  const token = tokens[i],
    alt = esc(token.content);
  let url;
  try {
    url = new URL(token.attrGet("src"), env.base);
  } catch {
    return "Diagram unavailable. " + alt;
  }
  if (url.origin !== location.origin || !/^https?:$/.test(url.protocol))
    return `Diagram unavailable. ${alt}`;
  return `<img src="${esc(url.href)}" alt="${alt}" loading="lazy" title="${esc(token.attrGet("title") || token.content)}">`;
};
md.inline.ruler.before("escape", "comment", (state, silent) => {
  if (!state.src.startsWith("<!--", state.pos)) return false;
  const end = state.src.indexOf("-->", state.pos + 4);
  if (end < 0) return false;
  state.pos = end + 3;
  return true;
});
const link = md.renderer.rules.link_open;
md.renderer.rules.link_open = (tokens, i, opts, env, self) => {
  const t = tokens[i],
    href = t.attrGet("href");
  try {
    const url = new URL(href, env.base);
    t.attrSet(
      "href",
      /^(https?:|mailto:)$/.test(url.protocol) ? url.href : "#",
    );
  } catch {
    t.attrSet("href", "#");
  }
  return link
    ? link(tokens, i, opts, env, self)
    : self.renderToken(tokens, i, opts);
};
export function render(el, source, path) {
  const env = { math: [], base: new URL(path, document.baseURI) };
  const html = md.render(source, env);
  el.innerHTML = DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ["style", "form", "input"],
    FORBID_ATTR: ["style"],
  });
  for (const span of el.querySelectorAll("[data-formula]")) {
    const token = env.math[span.dataset.formula];
    try {
      span.innerHTML = formula(token);
    } catch (err) {
      span.textContent = token.raw;
      span.className = "warning";
      span.title = "Equation unavailable";
      console.warn(path, err.message);
    }
  }
  for (const table of el.querySelectorAll("table")) {
    const wrap = document.createElement("div");
    wrap.className = "scroll";
    wrap.tabIndex = 0;
    table.replaceWith(wrap);
    wrap.append(table);
  }
  for (const pre of el.querySelectorAll("pre")) {
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.textContent = "Copy code";
    btn.onclick = () => copy(btn, pre.textContent);
    pre.before(btn);
    pre.tabIndex = 0;
  }
  for (const img of el.querySelectorAll("img")) {
    const btn = document.createElement("button");
    btn.className = "zoom";
    btn.title = "Enlarge diagram";
    img.replaceWith(btn);
    btn.append(img);
    const fail = () => btn.replaceWith("Diagram unavailable. " + img.alt);
    img.onerror = fail;
    if (img.complete && !img.naturalWidth) fail();
    btn.onclick = () => {
      const dialog = document.querySelector("dialog");
      dialog.querySelector("img").replaceWith(img.cloneNode());
      dialog.showModal();
    };
  }
}
export async function copy(btn, text) {
  const old = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied";
  } catch {
    btn.textContent = "Clipboard unavailable";
  }
  setTimeout(() => (btn.textContent = old), 1600);
}
