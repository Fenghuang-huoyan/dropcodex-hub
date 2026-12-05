export * from './types';
import type { GameModule } from './types';

import { mainSequenceModule } from './games/main-sequence';
import { gta6Module } from './games/gta-6';
import { weMarchAsOneModule } from './games/we-march-as-one';
import { belowTheStoneModule } from './games/below-the-stone';
import { nobleFatesModule } from './games/noble-fates';
import { marvelRivalsModule } from './games/marvel-rivals';
import { noAsteroidsModule } from './games/no-asteroids';
import { queensDomainModule } from './games/queens-domain';
import { heroClashModule } from './games/hero-clash';
import { enshroudedModule } from './games/enshrouded';
import { warotaModule } from './games/warota';
import { dungeonboundModule } from './games/dungeonbound';
import { ageOfSpiritsModule } from './games/age-of-spirits';
import { hordeOfDistractionModule } from './games/horde-of-distraction';

export const gamesRegistry: GameModule[] = [
  mainSequenceModule,
  gta6Module,
  weMarchAsOneModule,
  belowTheStoneModule,
  nobleFatesModule,
  marvelRivalsModule,
  noAsteroidsModule,
  queensDomainModule,
  heroClashModule,
  enshroudedModule,
  warotaModule,
  dungeonboundModule,
  ageOfSpiritsModule,
  hordeOfDistractionModule,
];

export function getGameBySlug(slug: string): GameModule | undefined {
  return gamesRegistry.find((g) => g.slug === slug);
}
