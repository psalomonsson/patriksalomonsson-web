import { getCollection } from 'astro:content';

export async function getGlosor() {
  const lists = await getCollection('glosor');
  return lists.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDateSv(date: Date) {
  return date.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
