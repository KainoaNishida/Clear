"use server";

import { redirect } from "next/navigation";

import { louisianaCallaisConcepts } from "@/src/content-seed";
import type { SourceIntakeInput } from "@/src/content-model";
import { buildDraftFromSourceIntake } from "@/src/server/editor/workflow";

export async function intakeSourceAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const publisher = String(formData.get("publisher") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();
  const pastedText = String(formData.get("pastedText") ?? "").trim();
  const editorNotes = String(formData.get("editorNotes") ?? "").trim();

  if (!title || !publisher) {
    redirect("/editor?intake=missing");
  }

  const input: SourceIntakeInput = {
    title,
    publisher,
    url: url || undefined,
    pastedText: pastedText || undefined,
    editorNotes: editorNotes || undefined,
    sourceType: "unknown",
    storageStatus: pastedText ? "excerpt_only" : "metadata_only"
  };
  const draft = buildDraftFromSourceIntake({
    input,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    concepts: louisianaCallaisConcepts
  });

  console.info("Clear source intake queued", {
    draftId: draft.id,
    claims: draft.candidateClaims.length
  });

  redirect(`/editor?intake=queued&draft=${draft.id}`);
}

export async function validateSeedDraftAction() {
  redirect("/editor?validation=complete");
}

export async function publishSeedStoryAction() {
  redirect("/editor?publish=ready_for_database");
}
