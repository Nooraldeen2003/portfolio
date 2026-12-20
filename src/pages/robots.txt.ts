import type { APIRoute } from 'astro';
import { indexSite } from '../data/release';

export const GET: APIRoute = () => new Response(
  indexSite
    ? 'User-agent: *\nAllow: /\nDisallow: /design-system/\n'
    : 'User-agent: *\nDisallow: /\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
