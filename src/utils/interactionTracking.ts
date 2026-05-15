export type InteractionEventName =
  | "opened_concept"
  | "marked_concept_familiar"
  | "missed_context_question"
  | "clicked_glossary_term"
  | "opened_actor_card"
  | "opened_source"
  | "viewed_perspective"
  | "opened_counterargument"
  | "completed_synthesis"
  | "requested_more_context";

export type TrackedInteraction = {
  id: string;
  name: InteractionEventName;
  timestamp: string;
  payload?: Record<string, string | number | boolean | null>;
};

const interactionStorageKey = "clear:louisiana-callais:interactions";
export const interactionEventName = "clear:interaction-tracked";

export function trackInteraction(
  name: InteractionEventName,
  payload?: TrackedInteraction["payload"]
) {
  if (typeof window === "undefined") {
    return;
  }

  const interaction: TrackedInteraction = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    timestamp: new Date().toISOString(),
    payload
  };

  const interactions = [...getTrackedInteractions(), interaction];
  window.localStorage.setItem(
    interactionStorageKey,
    JSON.stringify(interactions)
  );
  window.dispatchEvent(
    new CustomEvent<TrackedInteraction>(interactionEventName, {
      detail: interaction
    })
  );
  void sendInteractionEvent(interaction);
}

export function getTrackedInteractions(): TrackedInteraction[] {
  if (typeof window === "undefined") {
    return [];
  }

  const storedInteractions = window.localStorage.getItem(interactionStorageKey);

  if (!storedInteractions) {
    return [];
  }

  try {
    return JSON.parse(storedInteractions) as TrackedInteraction[];
  } catch {
    return [];
  }
}

export function clearTrackedInteractions() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(interactionStorageKey);
  window.dispatchEvent(new Event(interactionEventName));
}

function sendInteractionEvent(interaction: TrackedInteraction) {
  if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
    const blob = new Blob([JSON.stringify(interaction)], {
      type: "application/json"
    });

    navigator.sendBeacon("/api/interactions", blob);
    return;
  }

  return fetch("/api/interactions", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(interaction),
    keepalive: true
  }).catch(() => undefined);
}
