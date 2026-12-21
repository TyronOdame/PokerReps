export type Grade = 'Best' | 'Correct' | 'Inaccuracy' | 'Wrong' | 'Blunder';

/** Grades a choice by how often the strategy makes it. Thresholds come from docs/BUILD_PLAN.md. */
export function gradeByFrequency(frequencies: number[], chosen: number): Grade {
  const played = frequencies[chosen];
  const most = Math.max(...frequencies);
  if (played === most) return 'Best';
  if (played >= 0.25) return 'Correct';
  if (played >= 0.05) return 'Inaccuracy';
  return played === 0 && most === 1 ? 'Blunder' : 'Wrong';
}
