import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { RICH_MARKUP } from "./plain";

export { plain } from "./plain";

/*
  Inline markup for CMS-editable copy. Kept deliberately small so it reads well
  in a JSON field and can be typed by an editor or by Claude:
    [anchor text](/path/)   a link (site path, #anchor, https://, tel: or mailto:)
    **bold text**           bold
    ==highlighted text==    the page's accent colour (the gold words of a heading)
  Everything else is plain text. Paragraphs are separate strings, never HTML.
*/

const TOKEN = RICH_MARKUP;

export type RichLink = ComponentType<{ href: string; children: ReactNode }>;
export type RichSpan = ComponentType<{ children: ReactNode }>;

export interface RichOptions {
  /** Class of the highlight span (==text==). Default the site's gold, "text-[#C9A84C]". */
  hl?: string;
  /** Class of bold text (**text**). Default none. */
  bold?: string;
  /** Class of links. Default the site's dark gold, underlined. */
  link?: string;
  /** Full control over how links render (overrides `link`). */
  Link?: RichLink;
}

const isOutside = (href: string) => /^(https?:|tel:|mailto:)/i.test(href);
const DEFAULT_LINK = "font-semibold text-[#8B6914] underline underline-offset-2 hover:text-[#0D1B3E]";

/** The text as React nodes, with its links, bold and highlights rendered. */
export function rich(text: string | null | undefined, opts: RichOptions = {}): ReactNode {
  if (!text) return null;
  const linkClass = opts.link ?? DEFAULT_LINK;
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[1] !== undefined) {
      const href = m[2];
      if (opts.Link) {
        const L = opts.Link;
        out.push(<L key={key++} href={href}>{m[1]}</L>);
      } else if (isOutside(href) || href.startsWith("#")) {
        out.push(
          <a key={key++} href={href} className={linkClass} {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {m[1]}
          </a>
        );
      } else {
        out.push(<Link key={key++} href={href} className={linkClass}>{m[1]}</Link>);
      }
    } else if (m[3] !== undefined) {
      out.push(<strong key={key++} className={opts.bold}>{m[3]}</strong>);
    } else {
      out.push(<span key={key++} className={opts.hl ?? "text-[#C9A84C]"}>{m[4]}</span>);
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : <>{out}</>;
}
