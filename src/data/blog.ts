// Joins the blog collections: shared meta.yaml + one Markdown file per language.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';
import { languages } from '../i18n/config';

export type Article = {
  folder: string;                                  // folder name, e.g. "eplan-electric-p8-uvod"
  meta: CollectionEntry<'blogMeta'>['data'];
  texts: Partial<Record<Lang, CollectionEntry<'blogText'>>>;
};

export const showDrafts = process.env.SHOW_DRAFTS === '1';
const folderOf = (id: string) => id.split('/')[0];

export async function getArticles(): Promise<Article[]> {
  const metas = await getCollection('blogMeta', ({ data }) => showDrafts || (!data.draft && !data.example));
  const texts = await getCollection('blogText');
  return metas
    .map((m) => {
      const folder = folderOf(m.id);
      const t: Article['texts'] = {};
      for (const l of languages) {
        const e = texts.find((x) => x.id === `${folder}/${l}`);
        if (e) t[l] = e;
      }
      return { folder, meta: m.data, texts: t };
    })
    .sort((a, b) => b.meta.published.getTime() - a.meta.published.getTime());
}

/** URL slug of an article in a language: frontmatter slug, else folder name without leading "_". */
export const articleSlug = (a: Article, lang: Lang) => a.texts[lang]?.data.slug || a.folder.replace(/^_/, '');

/** Reading time in minutes, at about 200 words per minute of technical text. */
export function readingTime(body = ''): number {
  const words = body.replace(/<[^>]+>/g, ' ').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
