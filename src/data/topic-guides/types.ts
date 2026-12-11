export interface TopicCheatRow {
  item: string;
  locationOrCombo: string;
  effectOrRequirement: string;
}

export interface TopicSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface TopicGuide {
  gameSlug: string;
  topicSlug: string;
  /** Exact US Google Autocomplete / GSC query targeted by this standalone URL */
  targetQuery: string;
  /** Documented external search demand evidence */
  evidenceSource: string;
  title: string;
  h1: string;
  metaDescription: string;
  updatedDate: string;
  verifiedAgainst: string;
  /** Above-the-fold 3-second direct answer box */
  quickAnswerTitle: string;
  quickAnswerSummary: string;
  quickAnswerBullets: string[];
  cheatSheetHeading: string;
  cheatSheetColumns: [string, string, string];
  cheatSheetRows: TopicCheatRow[];
  sections: TopicSection[];
  faqs: TopicFaq[];
}
