function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeHref(url: string): boolean {
  return /^(https?:\/\/|mailto:|\/|#)/i.test(url.trim());
}

/**
 * Lightweight inline Markdown renderer for profile bio and news entries.
 * Supports: [label](url), **bold**, *italic*, and `inline code`.
 */
export function renderInlineMarkdown(input: string): string {
  let html = escapeHtml(input.trim());

  // Inline code first so contents inside backticks are not formatted
  const codeTokens: string[] = [];
  html = html.replace(/`([^`]+)`/g, (_, code: string) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code class="inline-code">${code}</code>`);
    return `@@CODE_${idx}@@`;
  });

  // Links: [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, rawUrl: string) => {
    const url = rawUrl.trim();
    if (!isSafeHref(url)) return label;
    const isExternal = /^https?:\/\//i.test(url);
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${url}"${attrs}>${label}</a>`;
  });

  // Bold: **text**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // Italic: *text*
  html = html.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');

  // Restore inline code
  html = html.replace(/@@CODE_(\d+)@@/g, (_, idx: string) => codeTokens[Number(idx)] ?? '');

  return html;
}

/**
 * Splits multiline text by blank lines into paragraphs with inline Markdown formatting.
 */
export function renderParagraphMarkdown(input: string): string[] {
  return input
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean)
    .map(renderInlineMarkdown);
}
