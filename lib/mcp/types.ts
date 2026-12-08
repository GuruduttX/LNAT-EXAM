export type Doc = Record<string, unknown>;

/** One line of a list result: enough to pick an item without loading it. */
export interface ItemSummary {
  id: string;
  title: string;
  slug?: string;
  status?: string;
  updatedAt?: string;
  [field: string]: unknown;
}

export interface UpdateResult {
  id: string;
  title: string;
  /** Fields whose saved value equals what was sent. */
  saved: string[];
  /** Fields the website stored differently or ignored, with what it actually holds now. */
  differs: { field: string; savedValue: unknown }[];
}

/**
 * One editable section of the website (blog posts, page copy, centres, ...).
 * Each is built against the site's own storage, so the MCP tools stay the
 * same for every section.
 */
export interface ContentType {
  key: string;
  label: string;
  /** What the section is, its main fields and any quirks, written for Claude. */
  description: string;
  list(): Promise<ItemSummary[]>;
  get(id: string): Promise<Doc>;
  create?(data: Doc): Promise<ItemSummary>;
  update?(id: string, changes: Doc): Promise<UpdateResult>;
  remove?(id: string): Promise<ItemSummary>;
}

export interface Site {
  /** Short id used in tool calls. */
  id: string;
  name: string;
  baseUrl: string;
  notes?: string;
  contentTypes: ContentType[];
  /** Stores a WebP image on the site's image host and returns its public URL. */
  uploadImage?(image: { bytes: Uint8Array; fileName: string }): Promise<string>;
  /** Stores a PDF on the site's file host and returns its public URL. */
  uploadFile?(file: { bytes: Uint8Array; fileName: string }): Promise<string>;
}

export class SiteError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}
