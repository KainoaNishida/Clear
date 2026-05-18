import type { StoryCandidateStatus } from "@/lib/db/schema";

const allowedTransitions: Record<StoryCandidateStatus, StoryCandidateStatus[]> = {
  ingested: ["candidate", "rejected"],
  candidate: ["drafted", "needs_review", "rejected"],
  drafted: ["needs_review", "approved", "rejected"],
  needs_review: ["approved", "rejected", "drafted"],
  approved: ["published", "needs_review"],
  published: ["needs_review"],
  rejected: ["candidate"]
};

export function canTransitionCandidateStatus(
  from: StoryCandidateStatus,
  to: StoryCandidateStatus
): boolean {
  return allowedTransitions[from].includes(to);
}

export function assertCandidateStatusTransition(
  from: StoryCandidateStatus,
  to: StoryCandidateStatus
) {
  if (!canTransitionCandidateStatus(from, to)) {
    throw new Error(`Cannot move candidate from ${from} to ${to}.`);
  }
}

