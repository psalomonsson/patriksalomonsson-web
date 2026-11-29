import { getCollection } from 'astro:content';
import { site } from '../site.config';

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

// The home page sections that have content, in order, with their numerals.
// Used by both the home page and the nav, so empty sections disappear from both.
export async function getSections() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const all = [
    { id: 'about', nav: 'About', heading: 'About', show: true }, // always has the run streak
    { id: 'work', nav: 'Work', heading: 'Work', show: Boolean(site.work.intro.length || site.work.roles.length) },
    { id: 'projects', nav: 'Projects', heading: 'Selected projects', show: projects.length > 0 },
    { id: 'writing', nav: 'Writing', heading: 'Writing', show: posts.length > 0 },
  ];
  return all.filter((s) => s.show).map((s, i) => ({ ...s, numeral: NUMERALS[i] }));
}
