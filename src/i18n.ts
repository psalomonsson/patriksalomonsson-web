// English is the default language and lives at /; Swedish lives under /sv/.
// Only the pages listed in TRANSLATED exist in both languages. Everything else (Läxförhör,
// posts) is in one language only and gets no language switch.

export const LANGS = ['en', 'sv'] as const;
export type Lang = (typeof LANGS)[number];

/** Text that is the same in both languages, or one version per language. */
export type T<V = string> = V | { en: V; sv: V };

export function t<V>(value: T<V>, lang: Lang): V {
  return value !== null && typeof value === 'object' && 'en' in value && 'sv' in value ? value[lang] : (value as V);
}

/** Paths (English, with trailing slash) of the pages that exist in both languages. */
export const TRANSLATED = ['/', '/runstreak/', '/washing-machine/'];

/** For getStaticPaths in src/pages/[...lang]/: one page at / and one at /sv/. */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'sv' } }];

export const langOf = (param: string | undefined): Lang => (param === 'sv' ? 'sv' : 'en');

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

/** The English path of a page, whichever language the given path is in. */
export function basePath(path: string): string {
  const p = withSlash(path);
  return p === '/sv/' ? '/' : p.startsWith('/sv/') ? p.slice(3) : p;
}

/**
 * A link to `path` in `lang`. Internal links to translated pages get /sv/ in Swedish; anything else
 * (Läxförhör, posts, external URLs, #anchors) is returned unchanged.
 */
export function localize(path: string, lang: Lang): string {
  if (lang === 'en' || !path.startsWith('/')) return path;
  const [pathname, hash = ''] = path.split('#');
  if (!TRANSLATED.includes(withSlash(pathname))) return path;
  return `/sv${withSlash(pathname)}${hash ? `#${hash}` : ''}`;
}

/** The same page in the other language, or null if it only exists in one. */
export function alternate(path: string, lang: Lang): string | null {
  const base = basePath(path);
  if (!TRANSLATED.includes(base)) return null;
  return lang === 'en' ? localize(base, 'sv') : base;
}

export const locale = { en: 'en-GB', sv: 'sv-SE' } as const;

// Interface text shared by the layout and the home page.
// Press Start 2P (the pixel font of headings, buttons and the footer) draws Å without its ring,
// so avoid Å in text shown in it; Ä and Ö are fine.
export const ui = {
  en: {
    homeLabel: 'home',
    nav: { about: 'About', work: 'Work', projects: 'Projects', writing: 'Writing' },
    heading: { about: 'About', work: 'High Scores', projects: 'Cartridges', writing: 'Messages', level: 'Level' },
    scores: { rank: 'RANK', player: 'PLAYER', years: 'YEARS' },
    rank: (i: number) => ['1ST', '2ND', '3RD'][i] ?? `${i + 1}TH`,
    coin: 'INSERT COIN TO CONTINUE',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    switchLang: 'På svenska',
    switchLangShort: 'SV',
    back: '< Home',
  },
  sv: {
    homeLabel: 'startsidan',
    nav: { about: 'Om mig', work: 'Jobb', projects: 'Projekt', writing: 'Texter' },
    heading: { about: 'Om mig', work: 'Topplista', projects: 'Kassetter', writing: 'Meddelanden', level: 'Bana' },
    scores: { rank: 'PLATS', player: 'SPELARE', years: 'ÅR' },
    // 1:a, 2:a, 3:e, 4:e … (11:e and 12:e, but 21:a and 22:a).
    rank: (i: number) => {
      const n = i + 1;
      return `${n}:${(n % 10 === 1 || n % 10 === 2) && n % 100 !== 11 && n % 100 !== 12 ? 'A' : 'E'}`;
    },
    coin: 'SÄTT IN ETT MYNT FÖR ATT FORTSÄTTA',
    toLight: 'Byt till ljust läge',
    toDark: 'Byt till mörkt läge',
    switchLang: 'In English',
    switchLangShort: 'EN',
    back: '< Hem',
  },
};
