/*
  Fields the site renders as HTML (blog content, FAQ answers, university
  overview) are checked before a connector save, so nothing that runs code
  reaches a public page.
*/

const BLOCKED_TAGS = /<\s*\/?\s*(script|style|iframe|frame|frameset|object|embed|form|input|button|textarea|select|link|meta|base|svg|math)\b/i;
const EVENT_HANDLER = /<[^>]+\s on[a-z]+\s*=/i;
const BAD_URL = /\b(href|src|action|formaction|xlink:href)\s*=\s*["']?\s*(javascript|vbscript|data):/i;

/** Problems with one HTML field, empty when it is safe to store. */
export function htmlProblems(field: string, value: unknown): string[] {
  if (typeof value !== "string" || !value) return [];
  const out: string[] = [];
  const tag = value.match(BLOCKED_TAGS);
  if (tag) out.push(`${field}: <${tag[1].toLowerCase()}> is not allowed; use h2, h3, p, ul, ol, li, strong, em, a, table, blockquote, img.`);
  if (EVENT_HANDLER.test(value)) out.push(`${field}: event-handler attributes (onclick=, onload=, ...) are not allowed.`);
  if (BAD_URL.test(value)) out.push(`${field}: links and images must be https://, a site path, #anchor, tel: or mailto:.`);
  return out;
}

/** Text of an HTML string, collapsed to single spaces. */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
