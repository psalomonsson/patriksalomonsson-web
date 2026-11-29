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

// The home page sections that have content, in order.
// Used by both the home page and the nav, so empty sections disappear from both.
export async function getSections() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const all = [
    { id: 'about', nav: 'about', show: true }, // always has the run streak
    { id: 'work', nav: 'work', show: Boolean(site.work.intro.length || site.work.roles.length) },
    { id: 'projects', nav: 'projects', show: projects.length > 0 },
    { id: 'writing', nav: 'blog', show: posts.length > 0 },
  ];
  return all.filter((s) => s.show);
}
