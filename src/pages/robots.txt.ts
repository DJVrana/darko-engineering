// robots.txt: everything may be crawled. The Sitemap line appears once SITE_URL is set.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  // STAGING=1 (test deployment): keep all crawlers out until the real launch.
  if (process.env.STAGING === '1') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const lines = ['User-agent: *', 'Allow: /'];
  if (site) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', new URL(import.meta.env.BASE_URL, site)).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
