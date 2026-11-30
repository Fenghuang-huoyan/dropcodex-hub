export * from './types';
import type { GameGuide } from './types';
import { guidesPart1A } from './part1a';
import { guidesPart1B } from './part1b';
import { guidesPart2 } from './part2';

export const allGameGuides: GameGuide[] = [
  ...guidesPart1A,
  ...guidesPart1B,
  ...guidesPart2,
];

export function getGuideBySlug(gameSlug: string): GameGuide | undefined {
  return allGameGuides.find((g) => g.gameSlug === gameSlug);
}
