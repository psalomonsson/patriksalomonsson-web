// All the editable text on the home page lives here.
// Anything left empty ('' or []) is simply not shown, so the page grows as you fill it in.

export const site = {
  name: 'Patrik Salomonsson',
  title: 'Patrik Salomonsson',
  description: 'Patrik Salomonsson — QA engineer in Stockholm.',

  hero: {
    // Tilted pill tags above the greeting.
    tags: ['QA engineer', 'builds stuff', 'Stockholm'],
    greeting: 'hi, i’m patrik',
    intro: 'I find bugs in apps for a living and make my own little projects for fun. This is my corner of the internet.',
  },

  // One short line for the lime "currently obsessed with" card. Empty hides the card.
  obsessedWith: '',

  // About: paragraphs shown above the run streak line.
  about: [] as string[],

  // Run streak: the start date counts as day 1. The number updates itself every day.
  runStreak: {
    start: '2023-06-18',
    startLabel: '18 June 2023',
  },

  work: {
    // Paragraphs; the first is shown in full colour, the rest muted.
    intro: [
      "I'm a QA engineer at Framna in Stockholm, working on the quality of the apps we build for our clients.",
      'Right now that means a card app for iOS and Android and the backend behind it: deciding what to test, keeping the test cases and test data in shape, running the regression rounds before each release, and writing bug reports that developers can act on.',
      'More and more of my time goes into tooling. I build command-line tools and MCP servers that let AI assistants read and update our test cases, find the right test accounts and put together test protocols, so the repetitive parts of QA take minutes instead of hours.',
      'I think the QA role as we know it will shrink, while quality assurance as a discipline will grow. Most of what I do is an attempt to work out what that means in practice.',
    ] as string[],
    // Newest first. A role whose years end in "now" gets the mint pill.
    // e.g. { title: 'QA Engineer', company: 'Framna', years: '2021 → now' }
    roles: [
      { title: 'QA Engineer', company: 'Framna', years: 'now' },
    ] as { title: string; company: string; years: string }[],
  },

  contact: {
    email: '', // e.g. 'hello@patriksalomonsson.se'
    linkedin: '', // full URL
    github: '', // full URL
  },
};
