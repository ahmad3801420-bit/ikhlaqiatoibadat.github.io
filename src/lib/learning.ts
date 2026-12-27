export const MAX_STARS = 15;
export const DEFAULT_REQUIRED_STARS = 10;
export function starsForScore(correct: number, total: number) {
  const ratio = total > 0 ? correct / total : 0;
  return ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0;
}
export type ChapterScore = { stars: number; correct: number; total: number };
export function certificateStatus(scores: Record<string, ChapterScore>, required: number) {
  const chapters = ['ex1','ex2','ex3','ex4','ex5'];
  const earned = chapters.reduce((sum, id) => sum + (scores[id]?.stars ?? 0), 0);
  const completed = chapters.every(id => scores[id]?.total === 10);
  return { earned, completed, eligible: completed && earned >= Math.min(MAX_STARS, Math.max(0, required)) };
}
