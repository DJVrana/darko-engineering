// Reads the project collection and decides what is published.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';

export type Project = CollectionEntry<'projects'>;

// SHOW_DRAFTS=1 includes drafts and the development example (local review only).
export const showDrafts = process.env.SHOW_DRAFTS === '1';

export async function getProjects(lang?: Lang): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => showDrafts || (!data.draft && !data.example));
  return all
    .filter((p) => !lang || !!p.data.text[lang])
    .sort((a, b) => b.data.order - a.data.order || (b.data.year ?? 0) - (a.data.year ?? 0));
}

/** URL slug: the file name without extension and without a leading underscore. */
export const slugOf = (p: Project) => p.id.replace(/^_/, '');
