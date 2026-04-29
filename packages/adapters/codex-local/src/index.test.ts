import { describe, expect, it } from "vitest";
import { CODEX_LOCAL_FAST_MODE_SUPPORTED_MODELS, models } from "./index.js";

describe("codex local adapter metadata", () => {
  it("exposes GPT-5.5 as a fallback model", () => {
    expect(models.some((model) => model.id === "gpt-5.5")).toBe(true);
  });

  it("allows Codex fast mode for GPT-5.5", () => {
    expect(CODEX_LOCAL_FAST_MODE_SUPPORTED_MODELS).toContain("gpt-5.5");
  });
});
