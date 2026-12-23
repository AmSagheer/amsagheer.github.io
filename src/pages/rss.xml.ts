import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/posts';
import { site } from '../site';

export async function GET(context: APIContext) {
  return rss({
    title: site.name,
    description: 'Notes on structures, machine learning and teaching engineering.',
    site: context.site!,
    items: (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/blog/${p.id}/` })),
  });
}
