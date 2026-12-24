import { defineMiddleware } from 'astro:middleware';

// Links that leave the site open in a new tab. This covers every page, blog posts included.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = (await response.text()).replace(/<a\b[^>]*\shref="(https?:\/\/[^"]+)"[^>]*>/g, (tag, href) =>
    new URL(href).host === context.site?.host || /\starget=/.test(tag) ? tag : tag.replace('<a', '<a target="_blank" rel="noopener"'));
  return new Response(html, { status: response.status, headers: response.headers });
});
