import type { APIRoute } from 'astro';

export const prerender = true;

const escapeXml = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// List actual indexable pages only; section anchors and the 404 page are excluded.
const indexablePaths = ['/'];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('sitemap.xml requires the public URL in astro.config.mjs.');
  const entries = indexablePaths.map(path =>
    `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`
  ).join('\n');

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
