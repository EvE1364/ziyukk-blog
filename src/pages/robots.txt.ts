import type { APIContext } from 'astro';

export async function GET({ site }: APIContext) {
  const base = site ?? new URL('https://example.com');
  const body = [
    'User-agent: *',
    'Allow: /',
    `Sitemap: ${new URL('sitemap-index.xml', base).href}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
