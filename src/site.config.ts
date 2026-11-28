// All the editable text on the home page lives here.
// Anything in [brackets] is a placeholder waiting for real content.

export const site = {
  name: 'Patrik Salomonsson',
  title: 'Patrik Salomonsson',
  description: 'Patrik Salomonsson — QA engineer in Stockholm. Work, side projects and writing.',

  hero: {
    kicker: 'Stockholm · Est. [YEAR]',
    intro:
      'Quality assurance by profession, builder by inclination. A small, considered collection of work, side projects and the occasional essay.',
  },

  about: [
    '[A few sentences about you — where you live, what you care about, what you do when you’re not working.]',
    '[Interests or hobbies — e.g. something outdoors, something you read, something you make.]',
  ],

  // Run streak: the start date counts as day 1. The number updates itself every day.
  runStreak: {
    start: '2023-06-18',
    startLabel: '18 June 2023',
  },

  work: {
    intro:
      'QA engineer at Framna, testing mobile and web apps. [What you focus on — e.g. test strategy, exploratory testing, building tools that make testing faster.]',
    roles: [
      { title: 'QA Engineer', company: 'Framna', years: '[YEAR] – Present' },
      { title: '[Previous role]', company: '[Company]', years: '[YEAR] – [YEAR]' },
    ],
  },

  contact: {
    email: '[email]',
    linkedin: '#',
    github: '#',
  },
};
