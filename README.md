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

## Edit the home page text

Everything on the home page that isn't a post or project — the intro, About paragraphs, work roles,
email and social links, and the run streak start date — is in **`src/site.config.ts`**.
Text in `[brackets]` is placeholder content.

## Add a post

1. Copy `src/content/posts/_template.md` to a new file, e.g. `src/content/posts/my-first-post.md`.
   The file name becomes the URL: `/writing/my-first-post/`.
2. Fill in `title`, `date` (YYYY-MM-DD) and `description`, and write the post in Markdown below the `---`.
3. Commit and push. The post appears in the Writing list on the home page (newest first), gets its own
   page and is added to the RSS feed (`/rss.xml`) and sitemap.

Add `draft: true` to keep a post off the site while you're writing it. Files starting with `_` are ignored.
While there are no posts, the home page shows "Forthcoming."

## Add a project

Create a file in `src/content/projects/`, e.g. `my-tool.md`:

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

Projects are numbered 01, 02, 03… on the home page in `order`. Replace or delete the
`placeholder-*.md` files when you add real ones.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages. It also rebuilds every night so the run streak number in the HTML stays current
(the page updates it in the browser anyway). The custom domain is set in `public/CNAME` and in the
repository's Pages settings; DNS is at Cloudflare.
