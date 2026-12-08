import { randomBytes } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getR2Client, getR2Config } from "@/lib/r2";
import { blogType, faqType, resourceType, topicType, universityType } from "./contentTypes";
import { customPageType } from "./customPageType";
import { pageType } from "./pageType";
import { SiteError, type Site } from "./types";

/* lnatexamindia.com as the one site of the /mcp connector. */

export const SITE_ID = "lnatexamindia";

async function putObject(key: string, body: Uint8Array, contentType: string) {
  const r2 = getR2Config();
  if (!r2) throw new SiteError(503, "File storage (Cloudflare R2) is not configured on the server, so files cannot be uploaded.");
  await getR2Client(r2).send(
    new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );
  return `${r2.publicUrl}/${key}`;
}

const unique = () => randomBytes(4).toString("hex");

export function lnatSite(origin: string): Site {
  const adminUrl = `${origin}/admin`;
  return {
    id: SITE_ID,
    name: "LNAT Exam India (lnatexamindia.com)",
    baseUrl: origin,
    notes:
      "LNAT preparation and UK law admissions site for Indian students (LNAT guide, preparation, UK and Indian law universities, " +
      "free resources). Every page is editable: code-built pages (home, about, FAQ, free resources, how to apply, the /blog, /topics " +
      "and /universities archives), the blog post, topic hub and university page templates and the site-wide header, footer and " +
      "WhatsApp button are 'page' items (their copy is kept in code as defaults; edits are stored on top and a field sent as null goes " +
      "back to the default). Blog posts are 'blog', university pages 'university', topic hubs 'topic', downloads 'resource', the " +
      "database FAQs 'faq', and brand-new pages 'custom_page'. Brand facts (name, email, WhatsApp) live in the 'page' item " +
      "'site-settings'. Exam and admission facts (dates, fees, scores, deadlines, offer rates) must come from an official source; " +
      "never invent them, and never write or invent student reviews, testimonials, results or quotes. Saves show on the live site at once.",
    contentTypes: [pageType(), blogType(), universityType(), topicType(), resourceType(), faqType(), customPageType(adminUrl)],
    async uploadImage({ bytes, fileName }) {
      return putObject(`LNAT_EXAM/mcp-uploads/${fileName.replace(/\.webp$/i, "")}_${unique()}.webp`, bytes, "image/webp");
    },
    async uploadFile({ bytes, fileName }) {
      return putObject(`LNAT_EXAM/resources/${fileName.replace(/\.pdf$/i, "")}_${unique()}.pdf`, bytes, "application/pdf");
    },
  };
}
