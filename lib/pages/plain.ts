/** The rich-text markup of lib/pages/rich.tsx: [text](href), **bold**, ==highlight==. */
export const RICH_MARKUP = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|==(.+?)==/g;

/** Text with the markup removed: for meta tags, JSON-LD, alt text and aria labels. */
export function plain(text: string | null | undefined): string {
  return String(text ?? "").replace(RICH_MARKUP, (_m, label?: string, _href?: string, bold?: string, hl?: string) => label ?? bold ?? hl ?? "");
}
