import { NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/adminAuth";
import { customPagesCollection } from "@/lib/customPages";
import { prepareCustomPage } from "@/lib/customPageRender";

/* One custom page (drafts included) for the admin preview, with its site tokens filled in. */
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = requireAdminRequest(req);
  if (authError) return authError;
  const { id } = await params;
  try {
    const page = await (await customPagesCollection()).findOne({ id }, { projection: { _id: 0 } });
    if (!page) return NextResponse.json({ error: "Custom page not found" }, { status: 404 });
    return NextResponse.json({ page: await prepareCustomPage(page) });
  } catch (err) {
    console.error("Custom page preview failed:", err);
    return NextResponse.json({ error: "Could not load the custom page" }, { status: 500 });
  }
}
