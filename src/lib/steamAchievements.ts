import liveData from '../data/steam-achievements-live.json';

interface LiveGameAchievements {
  appid: number;
  releaseDate: string;
  verifiedAt: string;
  verifiedDisplay: string;
  showPercentages: boolean;
  reliabilityNote: string;
  count: number;
  percentages: Record<string, number>;
}

const gamesMap = (liveData.games ?? {}) as Record<string, LiveGameAchievements>;

export function getLiveAchievementMeta(slug: string): {
  verifiedDisplay: string;
  verifiedAt: string;
  showPercentages: boolean;
  percentages: Record<string, number>;
} {
  const g = gamesMap[slug];
  if (!g) {
    return {
      verifiedDisplay: liveData.verifiedDisplay,
      verifiedAt: liveData.verifiedAt,
      showPercentages: false,
      percentages: {},
    };
  }
  return {
    verifiedDisplay: g.verifiedDisplay,
    verifiedAt: g.verifiedAt,
    showPercentages: Boolean(g.showPercentages),
    percentages: g.percentages ?? {},
  };
}
