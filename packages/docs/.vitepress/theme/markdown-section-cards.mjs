// markdown-it plugin: wrap each top-level section (split on H2 headings) in a
// `van-doc-card` div so component/guide pages render Vant-style white cards on
// the grey page background.
//
// The "代码演示 / Demos" section is NOT wrapped: its demo blocks already render
// their own white `.kite-demo` cards, so an outer card would double up.
//
// Uses html_block open/close tokens; VitePress concatenates these into the page
// template, producing real wrapper elements at build time (no client-side DOM
// surgery, no hydration flash).

function isDemosHeading(token, inlineToken) {
  if (token.attrGet("id") === "demos") return true;
  const text = (inlineToken && inlineToken.content) || "";
  return /代码演示|^\s*Demos?\s*$/i.test(text.trim());
}

export function sectionCardsPlugin(md) {
  md.core.ruler.push("van_doc_card_sections", (state) => {
    const tokens = state.tokens;
    if (!tokens.length) return;

    const out = [];
    let open = false;
    const openCard = () => {
      const t = new state.Token("html_block", "", 0);
      t.content = '<div class="van-doc-card">\n';
      out.push(t);
      open = true;
    };
    const closeCard = () => {
      const t = new state.Token("html_block", "", 0);
      t.content = "</div>\n";
      out.push(t);
      open = false;
    };

    // Does the document begin with an H2? If so, do not pre-open a card for a
    // leading chunk that has no content above the first H2.
    let firstTop = -1;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].level === 0) {
        firstTop = i;
        break;
      }
    }
    const firstTok = firstTop >= 0 ? tokens[firstTop] : null;
    const firstIsNonDemoH2 =
      firstTok &&
      firstTok.type === "heading_open" &&
      firstTok.tag === "h2" &&
      !isDemosHeading(firstTok, tokens[firstTop + 1]);
    if (!firstIsNonDemoH2) openCard();

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const isTopH2 = tok.level === 0 && tok.type === "heading_open" && tok.tag === "h2";
      if (isTopH2) {
        const demos = isDemosHeading(tok, tokens[i + 1]);
        if (open) closeCard();
        if (!demos) openCard();
        out.push(tok);
        continue;
      }
      out.push(tok);
    }
    if (open) closeCard();
    state.tokens = out;
  });
}
