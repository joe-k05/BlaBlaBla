import katex from "katex";
import "katex/contrib/mhchem";
const delimiters = { $$: "$$", "\\[": "\\]", "\\(": "\\)", $: "$" };
export function mathPlugin(md) {
  md.inline.ruler.before("escape", "math", (state, silent) => {
    const { src, pos } = state;
    const open = Object.keys(delimiters).find((d) => src.startsWith(d, pos));
    if (!open) return false;
    const close = delimiters[open];
    let end = src.indexOf(close, pos + open.length);
    while (end >= 0 && src[end - 1] === "\\") end = src.indexOf(close, end + 1);
    if (end < 0 || end >= state.posMax) return false;
    if (!silent) {
      const t = state.push("math", "", 0);
      t.content = src.slice(pos + open.length, end);
      t.markup = open;
      t.raw = src.slice(pos, end + close.length);
    }
    state.pos = end + close.length;
    return true;
  });
  md.renderer.rules.math = (tokens, i, opts, env) => {
    const index = env.math.push(tokens[i]) - 1;
    return `<span data-formula="${index}"></span>`;
  };
}
export function formula(token) {
  return katex.renderToString(token.content, {
    displayMode: ["$$", "\\["].includes(token.markup),
    throwOnError: true,
    trust: false,
    strict: "ignore",
    maxSize: 50,
    macros: {
      "\\bra": "\\langle #1\\rvert",
      "\\ket": "\\lvert #1\\rangle",
      "\\braket": "\\langle #1\\rangle",
    },
  });
}
