/**
 * 结构化数据（JSON-LD）唯一出口。
 *
 * 全站任何页面都不得手写 '@context' / '@type' 字面量，只能调用本文件的构造函数
 * （pre_push_guard.py 的 check_schema_single_source 会拦截违规提交）。
 *
 * 设计目的：谷歌对每种类型有"必填"和"推荐"字段。必填缺失 = 该富媒体不展示；
 * 推荐缺失 = Search Console 发邮件报问题。这里把两类字段都当成"必填"，
 * 缺任何一个，构建（astro build）当场抛错，错误的页面根本发不出去。
 *
 * 新增类型时，只改 SPEC 与对应构造函数；规范来源：https://developers.google.com/search/docs/appearance/structured-data
 */
import { hubConfig } from '../config/hub.config.mjs';

export type SchemaNode = Record<string, unknown> & { '@context': string; '@type': string };

interface Spec {
  required: string[];
  recommended: string[];
}

// required：缺了谷歌不展示；recommended：缺了 Search Console 报"非严重问题"。两类都强制。
// Organization 暂不要求 logo：站点没有 png/jpg 品牌 logo，不拿别的图凑数，有真 logo 后在此补 'logo'。
const SPEC: Record<string, Spec> = {
  Dataset: { required: ['name', 'description'], recommended: ['license', 'creator', 'url'] },
  Article: {
    required: ['headline'],
    recommended: ['image', 'datePublished', 'dateModified', 'author', 'publisher', 'description', 'mainEntityOfPage'],
  },
  FAQPage: { required: ['mainEntity'], recommended: [] },
  BreadcrumbList: { required: ['itemListElement'], recommended: [] },
  WebSite: { required: ['name', 'url'], recommended: ['description'] },
  Organization: { required: ['name'], recommended: ['url'] },
  WebApplication: { required: ['name'], recommended: ['url', 'description', 'applicationCategory', 'operatingSystem'] },
  CollectionPage: { required: ['name'], recommended: ['url', 'description'] },
};

function isBlank(v: unknown): boolean {
  if (v === undefined || v === null) return true;
  if (typeof v === 'string') return v.trim() === '';
  if (Array.isArray(v)) return v.length === 0;
  return false;
}

function finalize(node: SchemaNode, where: string): SchemaNode {
  const type = node['@type'];
  const spec = SPEC[type];
  if (!spec) {
    throw new Error(`[schema] 未登记的结构化数据类型 "${type}"（${where}）。请先在 src/lib/schema.ts 的 SPEC 登记其必填/推荐字段。`);
  }
  const missing = [...spec.required, ...spec.recommended].filter((f) => isBlank(node[f]));
  if (missing.length > 0) {
    throw new Error(`[schema] ${type} 缺少字段 ${missing.join(', ')}（${where}）。构建已中止，补齐后再发布。`);
  }
  return node;
}

const node = (type: string, fields: Record<string, unknown>): SchemaNode => ({
  '@context': 'https://schema.org',
  '@type': type,
  ...fields,
});

const abs = (path: string): string => `${hubConfig.siteUrl}${path}`;

export function breadcrumb(items: { name: string; path: string }[]): SchemaNode {
  const where = `BreadcrumbList ${items.map((i) => i.path).join(' > ')}`;
  for (const i of items) {
    if (isBlank(i.name) || isBlank(i.path)) throw new Error(`[schema] BreadcrumbList 有空的名称或路径（${where}）`);
  }
  return finalize(
    node('BreadcrumbList', {
      itemListElement: items.map((i, idx) => ({ '@type': 'ListItem', position: idx + 1, name: i.name, item: abs(i.path) })),
    }),
    where,
  );
}

/** 没有问答时返回 null，调用方用 .filter 去掉；有问答则每条都必须有问题和答案。 */
export function faqPage(faqs: { question: string; answer: string }[] | undefined | null, where = 'FAQPage'): SchemaNode | null {
  if (!faqs || faqs.length === 0) return null;
  for (const f of faqs) {
    if (isBlank(f.question) || isBlank(f.answer)) throw new Error(`[schema] FAQPage 存在空问题或空答案（${where}）`);
  }
  return finalize(
    node('FAQPage', {
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    }),
    where,
  );
}

export function article(a: {
  headline: string;
  description: string;
  path: string;
  imagePath: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}): SchemaNode {
  return finalize(
    node('Article', {
      headline: a.headline,
      description: a.description,
      image: isBlank(a.imagePath) ? [] : [new URL(a.imagePath, hubConfig.siteUrl).href],
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: { '@type': 'Organization', name: a.authorName, url: abs('/about/') },
      publisher: { '@type': 'Organization', name: hubConfig.brandName, url: abs('/') },
      mainEntityOfPage: abs(a.path),
    }),
    `Article ${a.path}`,
  );
}

export function dataset(d: { name: string; description: string; path: string }): SchemaNode {
  return finalize(
    node('Dataset', {
      name: d.name,
      description: d.description,
      url: abs(d.path),
      inLanguage: 'en',
      isAccessibleForFree: true,
      license: abs('/terms/'),
      creator: { '@type': 'Organization', name: hubConfig.brandName, url: abs('/') },
    }),
    `Dataset ${d.path}`,
  );
}

export function webApplication(w: { name: string; description: string; path: string }): SchemaNode {
  return finalize(
    node('WebApplication', {
      name: w.name,
      url: abs(w.path),
      applicationCategory: 'GameApplication',
      operatingSystem: 'All',
      description: w.description,
    }),
    `WebApplication ${w.path}`,
  );
}

export function collectionPage(c: { name: string; description: string; path: string }): SchemaNode {
  return finalize(
    node('CollectionPage', { name: c.name, url: abs(c.path), description: c.description }),
    `CollectionPage ${c.path}`,
  );
}

export function webSite(): SchemaNode {
  return finalize(node('WebSite', { name: hubConfig.brandName, url: abs('/'), description: hubConfig.tagline }), 'WebSite /');
}

export function organization(): SchemaNode {
  return finalize(
    node('Organization', { name: hubConfig.brandName, url: abs('/'), email: hubConfig.editorialEmail }),
    'Organization /',
  );
}

export const present = (x: SchemaNode | null): x is SchemaNode => x !== null;
