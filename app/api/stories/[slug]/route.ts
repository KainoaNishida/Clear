import { NextResponse } from "next/server";

import { getPublishedStoryBySlug } from "@/src/server/stories/repository";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const bundle = await getPublishedStoryBySlug(slug);

  if (!bundle) {
    return NextResponse.json({ error: "Story not found" }, { status: 404 });
  }

  return NextResponse.json(bundle);
}
