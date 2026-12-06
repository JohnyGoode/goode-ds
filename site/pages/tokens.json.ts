// Serves tokens/generated/tokens.json on the site, for tools that fetch it.
import type { APIRoute } from 'astro';
import data from '../../tokens/generated/tokens.json';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(data, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
