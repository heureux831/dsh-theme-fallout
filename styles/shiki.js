/**
 * Syntax-highlight token palette for the Fallout theme, extracted from the
 * built-in theme's styles/shiki.css in @deepseek-ai/dsh-client-ui-theme.
 *
 * Only the Fallout-scoped block is shipped here: the base :root / dark values
 * belong to the host's own shiki sheet, and this block overrides them while
 * `body[data-ds-theme="fallout"]` is active — green phosphor with amber
 * keywords, matching the base palette's warn hue so highlighted code stays
 * inside the CRT language.
 */
export const SHIKI_CSS = `
body[data-ds-theme='fallout'] {
  --shiki-token-constant: #6fe3a1;
  --shiki-token-string: #a3ffbe;
  --shiki-token-comment: #3a9b5c;
  --shiki-token-keyword: #ffb84d;
  --shiki-token-parameter: #ff9c5e;
  --shiki-token-function: #7dffa3;
  --shiki-token-string-expression: #8fffb0;
  --shiki-token-punctuation: #57c97c;
  --shiki-token-link: #5dff6e;
}
`
