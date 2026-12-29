import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getProfile } from '../lib/data';

export async function GET(context: APIContext) {
  const profile = getProfile();
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: `${profile.name.en} · Blog`,
    description: profile.tagline.en,
    site: context.site ?? 'https://66ronghua99.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary ?? '',
      link: `/blog/${post.id}/`,
    })),
  });
}
