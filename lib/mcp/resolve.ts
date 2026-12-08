import connectDB from "@/lib/db";
import { Blog } from "@/models/Blog";
import { Category } from "@/models/Category";
import { University } from "@/models/University";
import { customPagesCollection } from "@/lib/customPages";
import { PAGE_DEFS } from "@/lib/pages/registry";

/* find_page: which content types and items control a URL of the site. */

export interface PageMatch {
  type: string;
  id: string;
  what: string;
}

/** "https://lnatexamindia.com/Blog/My-Post/?x=1" → "/blog/my-post" (the site uses no trailing slash). */
export function normalizePath(input: string): string {
  let p = input.trim();
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname;
  } catch {
    // Not a URL: use it as a path.
  }
  p = p.split(/[?#]/)[0].toLowerCase();
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

/** Pages that show database lists, and which. */
const LIST_PAGES: Record<string, { type: string; what: string }[]> = {
  "/": [
    { type: "university", what: "Featured university cards (universities with featured: true, up to 6)" },
    { type: "topic", what: "Topic hub cards (the hubs named in the 'home' page item's topicHubSlugs)" },
  ],
  "/universities": [{ type: "university", what: "Every published university card (the 'university' list)" }],
  "/blog": [
    { type: "blog", what: "Every published post card (the 'blog' list; cornerstone posts first)" },
    { type: "topic", what: "Topic hub cards (published hubs with posts)" },
  ],
  "/topics": [{ type: "topic", what: "Every published topic hub (the 'topic' list)" }],
  "/free-resources": [{ type: "resource", what: "Every published download card (the 'resource' list)" }],
  "/faq": [{ type: "faq", what: "FAQ entries from the database (the 'faq' list), shown with the page's own built-in list" }],
};

function codePages(path: string): PageMatch[] {
  const out: PageMatch[] = [];
  // A page with copy of its own is not also a page of a route pattern that would match it.
  const exact = PAGE_DEFS.some((d) => !d.path.includes("[") && d.scope !== "layout" && normalizePath(d.path) === path);
  for (const d of PAGE_DEFS) {
    if (d.scope === "layout") continue;
    if (d.path.includes("[")) {
      const re = new RegExp(`^${normalizePath(d.path).replace(/\[[^\]]+\]/g, "[^/]+")}$`);
      if (!exact && re.test(path)) out.push({ type: "page", id: d.id, what: `${d.title}: copy shared by every page of ${d.path}` });
    } else if (normalizePath(d.path) === path) {
      out.push({ type: "page", id: d.id, what: `${d.title}: the page's copy` });
    }
  }
  // Site-wide blocks (header, footer, WhatsApp button, brand facts) show on every page.
  for (const d of PAGE_DEFS) if (d.scope === "layout") out.push({ type: "page", id: d.id, what: `${d.title} (site-wide, on every page)` });
  return out;
}

type Found = { _id: unknown; title?: string; name?: string; status?: string };
const draftNote = (d: Found) => (d.status === "draft" ? " (draft: not public yet)" : "");

async function dataPages(path: string): Promise<PageMatch[]> {
  const out: PageMatch[] = [];
  for (const l of LIST_PAGES[path] ?? []) out.push({ type: l.type, id: "(list_items)", what: l.what });
  const segs = path.split("/").filter(Boolean);
  if (!segs.length || !process.env.MONGODB_URI) return out;
  const last = segs[segs.length - 1];
  await connectDB();

  if (segs.length === 2 && segs[0] === "blog") {
    const blog = await Blog.findOne({ slug: last }, { title: 1, status: 1 }).lean<Found>();
    if (blog) out.push({ type: "blog", id: String(blog._id), what: `Blog post "${blog.title}"${draftNote(blog)}` });
  }
  if (segs.length === 2 && segs[0] === "universities") {
    const uni = await University.findOne({ slug: last }, { name: 1, status: 1 }).lean<Found>();
    if (uni) out.push({ type: "university", id: String(uni._id), what: `University "${uni.name}"${draftNote(uni)}` });
  }
  if (segs.length === 2 && segs[0] === "topics") {
    const hub = await Category.findOne({ slug: last }, { name: 1, status: 1 }).lean<Found>();
    if (hub) out.push({ type: "topic", id: String(hub._id), what: `Topic hub "${hub.name}"${draftNote(hub)}` });
  }
  if (segs.length === 1) {
    const custom = await (await customPagesCollection()).findOne(
      { $or: [{ slug: last }, { previousSlugs: last }] },
      { projection: { id: 1, title: 1, slug: 1, status: 1 } }
    );
    if (custom) {
      const moved = custom.slug !== last ? ` (this URL redirects to /${custom.slug})` : "";
      const draft = custom.status === "draft" ? " (draft: not public yet)" : "";
      out.push({ type: "custom_page", id: custom.id, what: `Custom page "${custom.title}"${moved}${draft}` });
    }
  }
  return out;
}

export async function findPage(input: string): Promise<{ path: string; matches: PageMatch[]; note?: string }> {
  const path = normalizePath(input);
  let data: PageMatch[] = [];
  try {
    data = await dataPages(path);
  } catch (err) {
    console.error("find_page lookup failed", err);
  }
  const seen = new Set<string>();
  const matches = [...codePages(path), ...data].filter((m) => {
    const k = `${m.type}:${m.id}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const pageSpecific = matches.filter((m) => !m.what.includes("site-wide"));
  return {
    path,
    matches,
    ...(pageSpecific.length
      ? {}
      : {
          note:
            "Nothing page-specific controls this URL through the connector: it may not exist. " +
            "For a brand-new page at a free one-segment URL, create a custom_page.",
        }),
  };
}
