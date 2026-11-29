import { describe, expect, it } from "vitest";
import { advanceVisibility, previewRank, VISIBILITY_STAGE_DURATION } from "./visibility-timeline";

describe("Visibility preview sequence", () => {
  it("cycles through four stages in order", () => {
    expect(advanceVisibility(0, 0, VISIBILITY_STAGE_DURATION)).toEqual({ stage: 1, elapsed: 0 });
    expect(advanceVisibility(1, 0, VISIBILITY_STAGE_DURATION)).toEqual({ stage: 2, elapsed: 0 });
    expect(advanceVisibility(2, 0, VISIBILITY_STAGE_DURATION)).toEqual({ stage: 3, elapsed: 0 });
    expect(advanceVisibility(3, 0, VISIBILITY_STAGE_DURATION)).toEqual({ stage: 0, elapsed: 0 });
  });
  it("moves the illustrative search result progressively to number one", () => {
    expect([0, 0.32, 0.5, 0.68, 1].map(previewRank)).toEqual([4, 3, 2, 1, 1]);
  });
});
