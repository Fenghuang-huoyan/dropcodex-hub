export interface Hero777Area {
  id: string;
  area: number;
  name: string;
  boss: string;
  normalDenom: number;
  rushDenom: number;
  rushEntryPct: number;
  sourceUrl: string;
}

export const HERO777_AREAS_SOURCE_URL = 'https://allthings.how/777-hero-win-odds-rush-rates/';

export const HERO777_AREAS: Hero777Area[] = [
  { id: 'a1', area: 1, name: 'Genesis Village', boss: 'Candy Panda', normalDenom: 33, rushDenom: 49, rushEntryPct: 95, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a2', area: 2, name: 'Meadow', boss: 'Hell Hound', normalDenom: 49, rushDenom: 49, rushEntryPct: 90, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a3', area: 3, name: 'Quiet Riverside', boss: 'Giant Crab', normalDenom: 75, rushDenom: 49, rushEntryPct: 85, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a4', area: 4, name: 'Misty Lake', boss: 'Serpenti', normalDenom: 99, rushDenom: 49, rushEntryPct: 80, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a5', area: 5, name: 'Abandoned Mine', boss: 'B.O.B', normalDenom: 149, rushDenom: 49, rushEntryPct: 80, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a6', area: 6, name: 'Forgotten Forest of Illusions', boss: 'Phantom Weasel', normalDenom: 199, rushDenom: 49, rushEntryPct: 75, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a7', area: 7, name: 'Giant Spore Grove', boss: 'Dreamgazer', normalDenom: 219, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a8', area: 8, name: 'Aether Spring & Golem Lake', boss: 'Gigant Molten Golem', normalDenom: 500, rushDenom: 49, rushEntryPct: 99, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a9', area: 9, name: 'Valley of Glass Runes', boss: 'Arcadinus', normalDenom: 319, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a10', area: 10, name: 'Roots of the World Tree', boss: 'Embla', normalDenom: 349, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a11', area: 11, name: 'Frozen Snowfield', boss: 'Riskera', normalDenom: 399, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a12', area: 12, name: 'Forgotten Golden Mint', boss: 'Mr. Gold', normalDenom: 999, rushDenom: 50, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a13', area: 13, name: 'Hall of Mirrors', boss: 'Shadow (your hero name)', normalDenom: 499, rushDenom: 49, rushEntryPct: 45, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a14', area: 14, name: 'Cathedral of the Wheel of Fate', boss: 'Celestia', normalDenom: 249, rushDenom: 49, rushEntryPct: 35, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a15', area: 15, name: 'Archive of Forgotten Memories', boss: '???', normalDenom: 555, rushDenom: 49, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a16', area: 16, name: 'Milky Way Forest', boss: 'Ortus', normalDenom: 599, rushDenom: 49, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a17', area: 17, name: 'Fading Star Bridge', boss: 'Bane', normalDenom: 629, rushDenom: 49, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a18', area: 18, name: "Witch's Castle Gate", boss: 'Zerves', normalDenom: 666, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a19', area: 19, name: "Witch's Castle Corridor", boss: 'Nihilion', normalDenom: 666, rushDenom: 49, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a20', area: 20, name: 'The Unwithering Cathedral', boss: 'Vesperion', normalDenom: 666, rushDenom: 49, rushEntryPct: 40, sourceUrl: HERO777_AREAS_SOURCE_URL },
  { id: 'a21', area: 21, name: "Summit of the Witch's Castle", boss: 'Medea', normalDenom: 666, rushDenom: 49, rushEntryPct: 50, sourceUrl: HERO777_AREAS_SOURCE_URL },
];
