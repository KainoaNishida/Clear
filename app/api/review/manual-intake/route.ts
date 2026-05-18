import { NextResponse } from "next/server";
import { isAuthorizedSecret } from "@/lib/auth";
import { ingestManualUrl } from "@/lib/ingestion/pipeline";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let token: string | null = null;
  let url: string | null = null;
  let title: string | undefined;
  let publisher: string | undefined;

  if (contentType.includes("application/json")) {
    const body = (await request.json()) as {
      token?: string;
      url?: string;
      title?: string;
      publisher?: string;
    };
    token = body.token ?? null;
    url = body.url ?? null;
    title = body.title;
    publisher = body.publisher;
  } else {
    const formData = await request.formData();
    token = formData.get("token")?.toString() ?? null;
    url = formData.get("url")?.toString() ?? null;
    title = formData.get("title")?.toString();
    publisher = formData.get("publisher")?.toString();
  }

  if (!isAuthorizedSecret(request, process.env.REVIEW_ACCESS_TOKEN, token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  const result = await ingestManualUrl({ url, title, publisher });

  return NextResponse.json({
    ok: true,
    result
  });
}

