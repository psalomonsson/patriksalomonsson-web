// All the editable text on the home page lives here.
// Anything left empty ('' or []) is simply not shown, so the page grows as you fill it in.
//
// Text can be one value for both languages ('Framna') or one per language ({ en: '…', sv: '…' }).
// The English page is at /, the Swedish one at /sv/.

import type { T } from './i18n';

export const site = {
  name: 'Patrik Salomonsson',
  title: 'Patrik Salomonsson',
  description: {
    en: 'Patrik Salomonsson — QA engineer in Stockholm.',
    sv: 'Patrik Salomonsson — QA-ingenjör i Stockholm.',
  } as T,

  hero: {
    boot: '**** PATRIK-OS V1.0 · 64K RAM SYSTEM ****' as T,
    intro: {
      en: 'QA engineer in Stockholm. I hunt bugs by day and build small tools and side projects by night.',
      sv: 'QA-ingenjör i Stockholm. Jag jagar buggar på dagarna och bygger små verktyg och sidoprojekt på kvällarna.',
    } as T,
  },

  // About: paragraphs shown above the run streak line.
  about: { en: [], sv: [] } as T<string[]>,

  // Run streak: the start date counts as day 1. The number updates itself every day.
  runStreak: {
    start: '2023-06-18',
    // Rough average, used for the achievements on /runstreak. Replace with real data later.
    kmPerWeek: 15,
  },

  work: {
    // Paragraphs; the first is shown in full colour, the rest muted.
    intro: {
      en: [
        "I'm a QA engineer at Framna in Stockholm, working on the quality of the apps we build for our clients.",
        'Right now that means a card app for iOS and Android and the backend behind it: deciding what to test, keeping the test cases and test data in shape, running the regression rounds before each release, and writing bug reports that developers can act on.',
        'More and more of my time goes into tooling. I build command-line tools and MCP servers that let AI assistants read and update our test cases, find the right test accounts and put together test protocols, so the repetitive parts of QA take minutes instead of hours.',
        'I think the QA role as we know it will shrink, while quality assurance as a discipline will grow. Most of what I do is an attempt to work out what that means in practice.',
      ],
      sv: [
        'Jag är QA-ingenjör på Framna i Stockholm och jobbar med kvaliteten i apparna vi bygger åt våra kunder.',
        'Just nu betyder det en kortapp för iOS och Android och backenden bakom den: att bestämma vad som ska testas, hålla testfall och testdata i ordning, köra regressionsrundorna inför varje release och skriva buggrapporter som utvecklarna kan agera på.',
        'Allt mer av min tid går till verktyg. Jag bygger kommandoradsverktyg och MCP-servrar som låter AI-assistenter läsa och uppdatera våra testfall, hitta rätt testkonton och sätta ihop testprotokoll, så att de repetitiva delarna av QA tar minuter i stället för timmar.',
        'Jag tror att QA-rollen som vi känner den kommer att krympa, medan kvalitetssäkring som disciplin kommer att växa. Det mesta jag gör är ett försök att lista ut vad det betyder i praktiken.',
      ],
    } as T<string[]>,
    // High scores, newest first. The first role is shown as the current one.
    // e.g. { title: 'QA Engineer', company: 'Framna', years: { en: '2021–NOW', sv: '2021–NU' } }
    roles: [
      { title: { en: 'QA Engineer', sv: 'QA-ingenjör' }, company: 'Framna', years: { en: 'NOW', sv: 'NU' } },
    ] as { title: T; company: T; years: T }[],
  },

  contact: {
    email: '', // e.g. 'hello@patriksalomonsson.se'
    linkedin: '', // full URL
    github: '', // full URL
  },
};
