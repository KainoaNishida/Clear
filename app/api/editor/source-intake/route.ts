import { NextResponse } from "next/server";

import { louisianaCallaisConcepts } from "@/src/content-seed";
import type { SourceIntakeInput } from "@/src/content-model";
import { isEditorAuthenticated } from "@/src/server/auth/editorAuth";
import { buildDraftFromSourceIntake } from "@/src/server/editor/workflow";

export async function POST(request: Request) {
  if (!(await isEditorAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const input = (await request.json()) as SourceIntakeInput;

  if (!input.title || !input.publisher) {
    return NextResponse.json(
      { error: "title and publisher are required" },
      { status: 400 }
    );
  }

  const draft = buildDraftFromSourceIntake({
    input,
    slug: input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    concepts: louisianaCallaisConcepts
  });

  return NextResponse.json({
    draft,
    publishable: false,
    message: "Draft created for human review; no story was auto-published."
  });
}
