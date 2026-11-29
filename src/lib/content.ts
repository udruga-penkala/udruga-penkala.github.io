import { getCollection, type CollectionEntry } from 'astro:content';
import { t, type Locale } from '../i18n/ui';

export type BlogEntry = CollectionEntry<'blog'>;
export type EventEntry = CollectionEntry<'events'>;
export type InitiativeEntry = CollectionEntry<'initiatives'>;
export type PageEntry = CollectionEntry<'pages'>;

/** Collection IDs are `hr/slug` or `en/slug`; return the locale-independent slug. */
export function slugOf(entry: { id: string }): string {
  return entry.id.replace(/^(hr|en)\//, '');
}

export function detailHref(locale: Locale, section: 'blog' | 'events', slug: string): string {
  const base = locale === 'hr' ? '' : '/en';
  return `${base}/${section}/${slug}/`;
}

async function localized<T extends { data: { locale: Locale } }>(
  collection: 'blog' | 'events' | 'initiatives' | 'pages',
  locale: Locale,
): Promise<T[]> {
  const entries = await getCollection(collection);
  return entries.filter((entry) => entry.data.locale === locale) as unknown as T[];
}

export async function getPosts(locale: Locale): Promise<BlogEntry[]> {
  const posts = await localized<BlogEntry>('blog', locale);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getEvents(locale: Locale): Promise<EventEntry[]> {
  const events = await localized<EventEntry>('events', locale);
  return events.sort((a, b) => a.data.eventDate.valueOf() - b.data.eventDate.valueOf());
}

export async function getInitiatives(locale: Locale): Promise<InitiativeEntry[]> {
  const initiatives = await localized<InitiativeEntry>('initiatives', locale);
  return initiatives.sort((a, b) => a.data.order - b.data.order);
}

export async function getPage(locale: Locale, section: 'home' | 'about' | 'join'): Promise<PageEntry> {
  const pages = await localized<PageEntry>('pages', locale);
  const page = pages.find((entry) => entry.data.section === section);
  if (!page) throw new Error(`Missing ${locale}/${section} entry in the pages collection`);
  return page;
}

export async function getPostBySlug(locale: Locale, slug: string): Promise<BlogEntry | undefined> {
  return (await getPosts(locale)).find((entry) => slugOf(entry) === slug);
}

export async function getEventBySlug(locale: Locale, slug: string): Promise<EventEntry | undefined> {
  return (await getEvents(locale)).find((entry) => slugOf(entry) === slug);
}

export async function getPostPaths(locale: Locale) {
  const posts = await getPosts(locale);
  return posts.map((post) => ({
    params: { id: slugOf(post) },
    props: { entry: post },
  }));
}

export async function getEventPaths(locale: Locale) {
  const events = await getEvents(locale);
  return events.map((event) => ({
    params: { id: slugOf(event) },
    props: { entry: event },
  }));
}

/** Upcoming = event date at or after today; past = everything before today. */
export function splitEvents(events: EventEntry[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return {
    upcoming: events.filter((event) => event.data.eventDate >= today),
    past: events.filter((event) => event.data.eventDate < today).reverse(),
  };
}

export function readingTime(body: string | undefined): number {
  const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}

const dateLocale: Record<Locale, string> = { hr: 'hr-HR', en: 'en-GB' };

export function formatDate(date: Date, locale: Locale, withTime = false): string {
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'Europe/Zagreb',
  };
  return new Intl.DateTimeFormat(dateLocale[locale], options).format(date);
}

export function categoryLabel(locale: Locale, category: BlogEntry['data']['category']): string {
  return t(locale, `blog.category.${category}`);
}

export function seriesLabel(locale: Locale, series: EventEntry['data']['series']): string {
  return t(locale, `series.${series}`);
}

export function statusLabel(locale: Locale, status: InitiativeEntry['data']['status']): string {
  return t(locale, `status.${status}`);
}
