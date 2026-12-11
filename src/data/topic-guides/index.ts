export * from './types';
import type { TopicGuide } from './types';
import { queensDomainTopics } from './queens-domain';
import { dungeonboundTopics } from './dungeonbound';
import { enshroudedTopics } from './enshrouded';

export const allTopicGuides: TopicGuide[] = [
  ...queensDomainTopics,
  ...dungeonboundTopics,
  ...enshroudedTopics,
];

export function getTopicGuidesByGame(gameSlug: string): TopicGuide[] {
  return allTopicGuides.filter((t) => t.gameSlug === gameSlug);
}

export function getTopicGuide(gameSlug: string, topicSlug: string): TopicGuide | undefined {
  return allTopicGuides.find((t) => t.gameSlug === gameSlug && t.topicSlug === topicSlug);
}
