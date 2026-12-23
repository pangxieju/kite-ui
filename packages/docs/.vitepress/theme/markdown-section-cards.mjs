// markdown-it plugin: wrap top-level sections in Vant-style `van-doc-card`
// blocks so component/guide pages show white cards on the grey page.
//
// Layout contract (batch 3):
//   - The H1 title and the "标签 … 分组 …" meta line stay OUTSIDE the cards
//     (page header), so the first card starts at the intro description.
//   - Each H2 section becomes its own card (w767 / r20 / pad 28 28 32 / mb32).
//   - The "代码演示 / Demos" section is left bare: its demo blocks are already
//     white `.kite-demo` cards, so an outer card would double up.

const OPENERS = new Set([
  "heading_open",
  "paragraph_open",
  "blockquote_open",
  "bullet_list_open",
  "ordered_list_open",
  "table_open",
  "fence",
  "code_block",
  "html_block",
  "html_inline",
  "inline",
  "hr",
]);

function isDemosHeading(token, inlineToken) {
  if (token.attrGet("id") === "demos") return true;
  const text = (inlineToken && inlineToken.content) || "";
  return /代码演示|^\s*Demos?\s*$/i.test(text.trim());
}

function isTagline(text) {
  return /^(标签|Tags)\s*[:：]/.test((text || "").trim());
}

export function sectionCardsPlugin(md) {
  md.core.ruler.push("van_doc_card_sections", (state) => {
    const tokens = state.tokens;
    if (!tokens.length) return;

    // Collect top-level block spans [start, end).
    const starts = [];
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.level === 0 && OPENERS.has(t.type)) starts.push(i);
    }
    if (!starts.length) return;
    const blocks = starts.map((s, k) => ({
      start: s,
      end: k + 1 < starts.length ? starts[k + 1] : tokens.length,
    }));

    const out = [];
    const openCard = () => {
      const t = new state.Token("html_block", "", 0);
      t.content = '<div class="van-doc-card">\n';
      out.push(t);
    };
    const closeCard = () => {
      const t = new state.Token("html_block", "", 0);
      t.content = "</div>\n";
      out.push(t);
    };
    const pushBlock = (b) => {
      for (let i = b.start; i < b.end; i++) out.push(tokens[i]);
    };

    let open = false;
    let leading = true; // still before the first H2
    for (const b of blocks) {
      const t = tokens[b.start];
      if (t.type === "heading_open" && t.tag === "h1") {
        // H1 stays outside the cards (page header).
        if (open) {
          closeCard();
          open = false;
        }
        pushBlock(b);
        continue;
      }
      if (t.type === "heading_open" && t.tag === "h2") {
        if (open) {
          closeCard();
          open = false;
        }
        leading = false;
        const demos = isDemosHeading(t, tokens[b.start + 1]);
        if (!demos) {
          openCard();
          open = true;
        }
        pushBlock(b);
        continue;
      }
      if (leading) {
        // First block after H1: skip the tag/meta paragraph (outside the card).
        const inline = tokens[b.start + 1];
        if (t.type === "paragraph_open" && isTagline(inline && inline.content)) {
          pushBlock(b);
          continue;
        }
        if (!open) {
          openCard();
          open = true;
        }
        pushBlock(b);
        continue;
      }
      // Inside the current section card, or the bare demo section.
      pushBlock(b);
    }
    if (open) closeCard();
    state.tokens = out;
  });
}
