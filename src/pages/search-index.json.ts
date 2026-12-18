import type { APIRoute } from 'astro';
import { buildSearchIndex } from '../data/tools.registry';

export const GET: APIRoute = () => {
  const omniIndex = buildSearchIndex();

  return new Response(JSON.stringify(omniIndex), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
