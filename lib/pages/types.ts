/**
 * One code-built page (or site-wide block) whose copy can be edited through the
 * CMS (the /mcp connector's "page" type). Registered in `lib/pages/registry.ts`.
 *
 * The page keeps its full default copy in code (`defaults`); the database holds
 * only the top-level fields an editor changed. With nothing edited the page
 * renders exactly as its code says.
 */
export interface PageDef<T extends Record<string, unknown> = Record<string, unknown>> {
  /** Stable id used by the API and the MCP connector, e.g. "about". */
  id: string;
  /** Name shown in lists. */
  title: string;
  /** Rough grouping for lists: "Main pages", "Archive pages", "Templates", "Site-wide", ... */
  group: string;
  /**
   * Public path of the page, without a trailing slash (the site does not use
   * them), e.g. "/about". Site-wide blocks use "/". Copy shared by every page of
   * a dynamic route (a template) uses the route pattern, e.g. "/blog/[slug]".
   */
  path: string;
  /** "layout" refreshes every page after a save (header, footer, site settings); default "page". */
  scope?: "page" | "layout";
  /** Other paths whose content shows this page's copy and must refresh with it. */
  alsoRevalidate?: string[];
  /** Notes for whoever edits the page (Claude through the connector): main fields, quirks. */
  notes?: string;
  /** The full default copy. Plain JSON only: strings, numbers, booleans, lists and objects. */
  defaults: T;
  /**
   * Extra {{tokens}} only this page uses, for values worked out in code (e.g. a
   * count). Site-wide tokens come from lib/pages/siteSettings.ts.
   */
  tokens?: () => Record<string, string>;
  /**
   * Extra checks on a save, after the shape check: the problems with the page's copy
   * as it would be after the save (empty when fine). E.g. pages whose copy is HTML
   * refuse scripts and event handlers.
   */
  validate?: (content: T) => string[];
}
