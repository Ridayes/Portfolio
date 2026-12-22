import { findXThumbnail, isAdminEnabled } from "@/lib/admin-store";

export async function POST(request: Request) {
  if (!isAdminEnabled()) return Response.json({ error: "Not found" }, { status: 404 });
  try {
    const { url } = (await request.json()) as { url?: string };
    return Response.json({ url: await findXThumbnail(String(url ?? "")) });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }
}
