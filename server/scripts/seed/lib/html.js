// Converts the news bodies (Strapi "Blocks": headings and paragraphs of text runs) to the HTML a `rich` field stores.
// Anything it does not understand throws, so content is never silently dropped by the seed.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => ESCAPES[c]);

function run(child) {
  if (typeof child?.text !== 'string') throw new Error(`Unsupported text run: ${JSON.stringify(child)}`);
  const unsupported = Object.keys(child).filter((k) => !['text', 'bold', 'type'].includes(k));
  if (unsupported.length) throw new Error(`Unsupported text formatting: ${unsupported.join(', ')}`);
  const text = escapeHtml(child.text);
  return child.bold ? `<strong>${text}</strong>` : text;
}

/** @param {{ type: string, level?: number, children: object[] }[]} blocks */
export function blocksToHtml(blocks) {
  return blocks
    .map((block) => {
      const inner = block.children.map(run).join('');
      if (block.type === 'paragraph') return `<p>${inner}</p>`;
      if (block.type === 'heading' && [2, 3, 4].includes(block.level)) return `<h${block.level}>${inner}</h${block.level}>`;
      throw new Error(`Unsupported block: ${block.type}${block.level ? ` level ${block.level}` : ''}`);
    })
    .join('\n');
}
