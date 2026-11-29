export const VISIBILITY_STAGE_DURATION = 14000;
export const VISIBILITY_STAGE_COUNT = 4;

export function previewRank(progress: number) {
  if (progress < 0.32) return 4;
  if (progress < 0.5) return 3;
  if (progress < 0.68) return 2;
  return 1;
}

export function advanceVisibility(stage: number, elapsed: number, delta: number) {
  const total = elapsed + delta;
  return {
    stage: (stage + Math.floor(total / VISIBILITY_STAGE_DURATION)) % VISIBILITY_STAGE_COUNT,
    elapsed: total % VISIBILITY_STAGE_DURATION,
  };
}
