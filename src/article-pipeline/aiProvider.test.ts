import { describe, expect, it } from "vitest";

import { createUnavailableAiProvider } from "./aiProvider";

describe("createUnavailableAiProvider", () => {
  it("fails closed when AI is not configured", async () => {
    const provider = createUnavailableAiProvider();

    await expect(provider.validateAgainstEditorialRules({} as never)).rejects.toThrow(
      "No AI provider is configured"
    );
  });
});
