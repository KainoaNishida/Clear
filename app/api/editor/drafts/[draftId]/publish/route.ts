import { NextResponse } from "next/server";

import { validateStory } from "@/src/article-pipeline";
import {
  louisianaCallaisConcepts,
  louisianaCallaisStory
} from "@/src/content-seed";
import { isEditorAuthenticated } from "@/src/server/auth/editorAuth";

export async function POST(
  _request: Request,
  context: { params: Promise<{ draftId: string }> }
) {
  if (!(await isEditorAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { draftId } = await context.params;
  const issues = validateStory({
    story: louisianaCallaisStory,
    concepts: louisianaCallaisConcepts
  });
  const hasErrors = issues.some((issue) => issue.severity === "error");

  if (hasErrors) {
    return NextResponse.json(
      {
        draftId,
        published: false,
        issues
      },
      { status: 409 }
    );
  }

  return NextResponse.json({
    draftId,
    published: Boolean(process.env.DATABASE_URL),
    reviewRequired: false,
    storyId: louisianaCallaisStory.id
  });
}
