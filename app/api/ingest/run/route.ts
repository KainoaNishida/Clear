import { NextResponse } from "next/server";
import { isAuthorizedSecret } from "@/lib/auth";
import { runIngestionOnce } from "@/lib/ingestion/pipeline";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAuthorizedSecret(request, process.env.CRON_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runIngestionOnce();

  return NextResponse.json({
    ok: true,
    result
  });
}

