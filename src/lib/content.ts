import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { t, ui, type Lang } from '../i18n';

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(date: Date, lang: Lang = 'en') {
  return date
    .toLocaleDateString(lang === 'sv' ? 'sv-SE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .replace('.', '')
    .toUpperCase();
}

// The home page sections that have content, in order, with their level numbers.
// Used by both the home page and the nav, so empty sections disappear from both.
export async function getSections(lang: Lang = 'en') {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const { nav, heading } = ui[lang];
  const all = [
    { id: 'about', color: 'cyan', show: true }, // always has the run streak
    { id: 'work', color: 'pink', show: Boolean(t(site.work.intro, lang).length || site.work.roles.length) },
    { id: 'projects', color: 'yellow', show: projects.length > 0 },
    { id: 'writing', color: 'green', show: posts.length > 0 },
  ] as const;
  // Levels are numbered in the order the visible sections appear.
  return all
    .filter((s) => s.show)
    .map((s, i) => ({ id: s.id, color: s.color, nav: nav[s.id], heading: heading[s.id], level: i + 1 }));
}
