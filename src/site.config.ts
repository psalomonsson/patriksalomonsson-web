// All the editable text on the home page lives here.
// Anything left empty ('' or []) is simply not shown, so the page grows as you fill it in.

export const site = {
  name: 'Patrik Salomonsson',
  title: 'Patrik Salomonsson',
  description: 'Patrik Salomonsson — QA engineer in Stockholm.',

  hero: {
    kicker: 'Stockholm',
    intro: 'Quality assurance by profession, builder by inclination.',
  },

  // About: paragraphs shown above the run streak line.
  about: [] as string[],

  // Run streak: the start date counts as day 1. The number updates itself every day.
  runStreak: {
    start: '2023-06-18',
    startLabel: '18 June 2023',
  },

  work: {
    intro: 'QA engineer at Framna, testing mobile and web apps.',
    // e.g. { title: 'QA Engineer', company: 'Framna', years: '2021 – Present' }
    roles: [] as { title: string; company: string; years: string }[],
  },

  contact: {
    email: '', // e.g. 'hello@patriksalomonsson.se'
    linkedin: '', // full URL
    github: '', // full URL
  },
};
