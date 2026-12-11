# patriksalomonsson.se

Personal site for Patrik Salomonsson, built with [Astro](https://astro.build) and published to
[patriksalomonsson.se](https://patriksalomonsson.se) by GitHub Pages.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # static site in dist/
npm run preview  # serve the built site
```

## Languages

The site is in English at `/` and in Swedish under `/sv/`. Only the home page, `/runstreak` and
`/washing-machine` exist in both languages; they live in `src/pages/[...lang]/`, where each file
builds both versions. On those pages an SV/EN button next to the theme toggle links to the same page in
the other language, and the head carries `hreflang` links. Läxförhör is Swedish only and posts are
English only; they get no button.

Interface text shared by the layout and home page (nav, headings, footer) is in `src/i18n.ts`. Text
specific to one page sits at the top of that page or component. To add another bilingual page, put it
in `src/pages/[...lang]/` and add its path to `TRANSLATED` in `src/i18n.ts`.

## Edit the home page text

Everything on the home page that isn't a post or project — the intro, About paragraphs, work roles,
email and social links, and the run streak start date — is in **`src/site.config.ts`**.
Text there is either one value for both languages (`'Framna'`) or one per language
(`{ en: '…', sv: '…' }`). Anything left empty there isn't shown, and sections with no content (Projects, Writing) are hidden
from both the page and the nav until you add something. Level numbers (LEVEL 1, 2, 3…) follow
whatever is visible.

Work roles (the High Scores table) are `site.work.roles`, newest first: the first one is shown as
the current role and ranks (1ST, 2ND…) are generated in order. Projects become cartridges labelled
CART 01, 02… with colours cycling red, blue, green.

## Design

Early 80s home computer look: Press Start 2P for headings, Space Mono for text, both self-hosted
via `@fontsource`. Colours are tokens at the top of `src/styles/global.css`. Dark is the default;
the sun/moon button switches theme and remembers the choice.

## Add a post

1. Copy `src/content/posts/_template.md` to a new file, e.g. `src/content/posts/my-first-post.md`.
   The file name becomes the URL: `/writing/my-first-post/`.
2. Fill in `title`, `date` (YYYY-MM-DD) and `description`, and write the post in Markdown below the `---`.
3. Commit and push. The post appears in the Writing list on the home page (newest first), gets its own
   page and is added to the RSS feed (`/rss.xml`) and sitemap.

Add `draft: true` to keep a post off the site while you're writing it. Files starting with `_` are ignored.
The Writing section and its nav link appear once the first post exists.

## Add a project

Copy `src/content/projects/_template.md` to a new file, e.g. `my-tool.md`, and fill it in:

```md
---
name: "My tool"
description: "One line on what it does and why I built it."
tech: "TypeScript"
year: "2026"
link: "https://github.com/psalomonsson/my-tool"   # optional
order: 1                                          # lower numbers are listed first
---
```

`name`, `description`, `tech` and `year` can be one text for both languages or one per language
(`description:` followed by indented `en:` and `sv:`). Links to bilingual pages such as `/runstreak/`
point to `/sv/runstreak/` on the Swedish home page automatically.

Projects are numbered 01, 02, 03… on the home page in `order`. The Projects section appears
once the first project exists.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages. It also rebuilds every night so the run streak number in the HTML stays current
(the page updates it in the browser anyway). The custom domain is set in `public/CNAME` and in the
repository's Pages settings; DNS is at Cloudflare.

## Glosor

Melvin's vocabulary lists are part of Läxförhör: they are listed on `/laxforhor` and each has a practice
page at `/laxforhor/glosor/<list>/`. The old `/melvin` links redirect there (`astro.config.mjs`).

To add a week, copy `src/content/glosor/v48-49.json` to a new file (e.g. `v50-51.json`) and change
`title`, `date` and `words`. Each word is `["svenska", "english"]`; use `/` for alternatives that
all count as right (`"stänka/strö"`). The newest list is shown first.

## Washing machine

`/washing-machine` says whether it's a good time to start a wash, or when to start so the whole
program is cheapest. It fetches today's and tomorrow's 15-minute spot prices for SE3 from
elprisetjustnu.se in the browser. The settings are at the top of `src/lib/washing.ts`: price area,
"OK" margin, energy tax, VAT and `OTHER_PER_KWH_SEK` (grid fee and Tibber surcharge per kWh, 0 until
filled in from the bill). `loadProfile` is the kWh used in each 15 minutes of the program, by default
about 0.8 kWh with most of it in the first 30 minutes; replace it with measured values.

## Läxförhör

`/laxforhor` is homework practice: each set has flashcards (`/laxforhor/<set>/`) and a multiple-choice
test (`/laxforhor/<set>/prov/`). Sets are JSON files in `src/content/laxforhor/`; the file name is the URL.

- `sections`: short key → name, e.g. `"el": "Vad är elektricitet?"`.
- `cards`: `["section", "question", "answer"]`.
- `quiz`: `["section", "question", "right answer", ["wrong", "wrong", "wrong"]]`. The options are shuffled
  on the page. Leave `quiz` out and the set gets no test page.

Which cards a viewer knows is saved in their browser, keyed by the question text.

The overview uses the site's arcade theme. The flashcard, test and glosor pages have a cosy Christmas
look instead (blush-cream cards, pine-green night, a snowdrift of tomtar and presents), with Lexend
self-hosted via `@fontsource/lexend`. The tomte and present drawings are SVG symbols in the layout. The layout is
`src/layouts/Laxforhor.astro` and the styles are in `src/styles/laxforhor.css`.
