import { NextResponse } from "next/server";
import { isAuthorizedSecret } from "@/lib/auth";
import { reviewCandidateDecision } from "@/lib/db/repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type DecisionRouteContext = {
  params: Promise<{ candidateId: string }>;
};

export async function POST(request: Request, context: DecisionRouteContext) {
  const contentType = request.headers.get("content-type") ?? "";
  let token: string | null = null;
  let decision: "approved" | "rejected" | "needs_review" | null = null;
  let reviewNotes: string | undefined;

  if (contentType.includes("application/json")) {
    const body = (await request.json()) as {
      token?: string;
      decision?: "approved" | "rejected" | "needs_review";
      reviewNotes?: string;
    };
    token = body.token ?? null;
    decision = body.decision ?? null;
    reviewNotes = body.reviewNotes;
  } else {
    const formData = await request.formData();
    token = formData.get("token")?.toString() ?? null;
    const formDecision = formData.get("decision")?.toString();
    decision =
      formDecision === "approved" ||
      formDecision === "rejected" ||
      formDecision === "needs_review"
        ? formDecision
        : null;
    reviewNotes = formData.get("reviewNotes")?.toString();
  }

  if (!isAuthorizedSecret(request, process.env.REVIEW_ACCESS_TOKEN, token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!decision) {
    return NextResponse.json(
      { error: "A valid decision is required" },
      { status: 400 }
    );
  }

  const { candidateId } = await context.params;
  const result = await reviewCandidateDecision({
    candidateId,
    decision,
    reviewNotes
  });

  return NextResponse.json({
    ok: true,
    result
  });
}

