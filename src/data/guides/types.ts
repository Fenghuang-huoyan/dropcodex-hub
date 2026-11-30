export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
};

export type GameGuide = {
  gameSlug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  updatedDate: string;
  verifiedAgainst: string;
  readingMinutes: number;
  executiveSummary: string[];
  sections: GuideSection[];
  pitfalls: { title: string; fix: string }[];
};
