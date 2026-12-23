import type { APIRoute } from 'astro';
import { absoluteUrl, pages } from '../data/seo';

/** Written once, during the build. No `lastmod`, because nothing records when a page really changed. */
export const GET: APIRoute = () => {
  const urls = Object.values(pages).map(({ path }) => `  <url><loc>${absoluteUrl(path)}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
