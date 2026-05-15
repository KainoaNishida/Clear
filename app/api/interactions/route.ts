import { NextResponse } from "next/server";

import type { TrackedInteraction } from "@/src/utils/interactionTracking";

const acceptedInteractionNames = new Set([
  "opened_concept",
  "marked_concept_familiar",
  "missed_context_question",
  "clicked_glossary_term",
  "opened_actor_card",
  "opened_source",
  "viewed_perspective",
  "opened_counterargument",
  "completed_synthesis",
  "requested_more_context"
]);

export async function POST(request: Request) {
  const event = (await request.json().catch(() => null)) as
    | TrackedInteraction
    | null;

  if (!event || !acceptedInteractionNames.has(event.name)) {
    return NextResponse.json(
      { error: "Unsupported interaction event" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    accepted: true,
    stored: Boolean(process.env.DATABASE_URL),
    eventId: event.id
  });
}
