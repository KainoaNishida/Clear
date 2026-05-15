import { NextResponse } from "next/server";

import type { PipelineJob } from "@/src/content-model";
import { isEditorAuthenticated } from "@/src/server/auth/editorAuth";

export async function POST(request: Request) {
  if (!(await isEditorAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const input = (await request.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;
  const now = new Date().toISOString();
  const job: PipelineJob = {
    id: `job-${Date.now()}`,
    type: "source_normalization",
    status: "queued",
    sourceDocumentIds: [],
    input,
    createdAt: now,
    updatedAt: now
  };

  return NextResponse.json({ job });
}
