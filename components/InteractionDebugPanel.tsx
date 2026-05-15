"use client";

import { useEffect, useState } from "react";

import {
  clearTrackedInteractions,
  getTrackedInteractions,
  interactionEventName,
  type TrackedInteraction
} from "@/src/utils/interactionTracking";

export function InteractionDebugPanel() {
  const [interactions, setInteractions] = useState<TrackedInteraction[]>([]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    function refreshInteractions() {
      setInteractions(getTrackedInteractions());
    }

    refreshInteractions();
    window.addEventListener(interactionEventName, refreshInteractions);
    window.addEventListener("storage", refreshInteractions);

    return () => {
      window.removeEventListener(interactionEventName, refreshInteractions);
      window.removeEventListener("storage", refreshInteractions);
    };
  }, []);

  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <details className="fixed bottom-4 right-4 z-40 max-h-[70vh] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-line bg-paper-soft p-3 text-xs shadow-soft">
      <summary className="cursor-pointer list-none font-semibold text-ink">
        Interaction debug ({interactions.length})
      </summary>
      <div className="mt-3 space-y-3">
        <button
          className="rounded-lg border border-line bg-paper px-3 py-2 font-semibold text-ink transition hover:border-quiet-blue focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
          onClick={() => {
            clearTrackedInteractions();
            setInteractions([]);
          }}
          type="button"
        >
          Clear events
        </button>
        <ol className="space-y-2">
          {interactions.slice().reverse().map((interaction) => (
            <li className="rounded-lg bg-paper p-2" key={interaction.id}>
              <p className="font-semibold text-ink">{interaction.name}</p>
              <p className="mt-1 text-ink/60">{interaction.timestamp}</p>
              {interaction.payload ? (
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-ink/70">
                  {JSON.stringify(interaction.payload, null, 2)}
                </pre>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
}
