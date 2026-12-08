import type { APIRoute } from 'astro';
import { getBuildTimePluginIndex } from '../../../data/plugins';

export const GET: APIRoute = async () => {
  const index = await getBuildTimePluginIndex();
  return new Response(`${JSON.stringify(index, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
