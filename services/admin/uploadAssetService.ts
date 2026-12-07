import { randomBytes } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getR2Client, getR2Config } from "@/lib/r2";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  // Free-resource downloads (components/Admin/Resource/ResourcePdfSection.tsx).
  "application/pdf": "pdf",
};

/** Callers pass e.g. "LNAT_EXAM/Universitys" or "cms-content"; keep keys URL-safe and inside the bucket. */
const cleanFolder = (folder: string) =>
  folder
    .trim()
    .replace(/[^a-zA-Z0-9/_-]/g, "") // also drops ".." traversal
    .replace(/\/{2,}/g, "/")
    .replace(/^\/+|\/+$/g, "") || "LNAT_EXAM";

const cleanBaseName = (name: string) =>
  name
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 60) || "file";

/**
 * Stores an uploaded image or PDF on Cloudflare R2 and returns its public URL.
 * There is deliberately no Cloudinary fallback: if R2 is not configured the
 * upload fails instead of silently landing somewhere else.
 */
export const uploadAssetService = async (file: File, folder: string) => {
  const r2 = getR2Config();
  if (!r2) {
    throw new Error("File storage (Cloudflare R2) is not configured on the server.");
  }

  const ext = EXTENSIONS[file.type];
  if (!ext) throw new Error(`Unsupported file type: ${file.type || "unknown"}`);

  const buffer = Buffer.from(await file.arrayBuffer());
  const baseName = cleanBaseName(file.name);
  // Same idea as Cloudinary's use_filename + unique_filename.
  const key = `${cleanFolder(folder)}/${baseName}_${randomBytes(4).toString("hex")}.${ext}`;

  await getR2Client(r2).send(
    new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: buffer,
      ContentType: file.type,
      // Keys are unique per upload, so a stored file never changes.
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return {
    url: `${r2.publicUrl}/${key}`,
    publicId: key,
    format: ext,
    bytes: buffer.length,
    resourceType: ext === "pdf" ? "raw" : "image",
    originalFilename: baseName,
  };
};
