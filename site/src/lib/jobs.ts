import { getCollection, type CollectionEntry } from 'astro:content';
import { config } from '../config.ts';
import type { Dict, Lang } from '../i18n/index.ts';

export type Job = CollectionEntry<'jobs'>;

export async function openJobs(): Promise<Job[]> {
  const today = new Date().toISOString().slice(0, 10);
  const jobs = await getCollection('jobs', ({ data }) =>
    data.published && (data.sample ? config.draft : data.validThrough >= today));
  return jobs.sort((a, b) => b.data.datePosted.localeCompare(a.data.datePosted));
}

export function pay(job: Job, lang: Lang): string {
  const { min, max } = job.data.pay;
  const n = (v: number) =>
    new Intl.NumberFormat(lang, { minimumFractionDigits: v % 1 ? 2 : 0 }).format(v);
  return min === max ? `${n(min)} €` : `${n(min)}–${n(max)} €`;
}

/** Numeric dates read the same in every language and avoid patchy uz locale data. */
export function startDate(job: Job, t: Dict): string {
  return job.data.start?.split('-').reverse().join('.') ?? t.job.asap;
}
