import { getCollection } from 'astro:content';

export async function getLaxforhor() {
  const sets = await getCollection('laxforhor');
  return sets.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
