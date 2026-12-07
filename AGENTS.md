# AGENTS.md (research-snacks)

- Register: FOR AGENTS. Public repo: nothing private, ever.
- What: one folder per experiment in `entries/` -> static site in `site/` via `bun run build` (Astro + bun). Live: researchsnacks.semanticmachines.fyi. Sister site: model-data-points (datapoints.semanticmachines.fyi).

## Add an entry

1. Folder `entries/YYYY-MM-DD-short-slug/` contains only `index.md` (frontmatter fields in README.md; `id` = folder name) and `charts/`. Charts holds only rendering assets: PNG, chart CSV, Vega-Lite specifications and HTML infographic snippets.
2. Research data and analysis code belong in `techczech/research-snacks-data`, under `snacks/<entry-id>/`. Check its source/licensing decisions before copying; withhold restricted corpus text and run records. Add the verified local-to-GitHub paths to `src/lib/research-assets.json`; the build rewrites entry data/code links to GitHub blob URLs and generates the Files lists. Keep the checking-repository link. Every number must be traceable to those research files. Time taken is measured; human time is an estimate and says so.
2a. Chart images carry attribution (Research Snacks and the snack's public URL). Live charts get it from `src/scripts/chart-share.ts`, so the page, the Copy image button and the ⋯ menu exports all include it. Static PNGs get a footer from `python3 scripts/stamp-charts.py`: run it after every (re)generation of a PNG; `bun run check` fails while any PNG lacks it. Analysis code writes the plain PNG; never stamp inside it.
3. Short link: every published snack has a stable code `rs-xxxx` (the `shortlink` frontmatter field, the single source). Mint it when you publish, never reuse or change one: in the semanticmachines repo run `node scripts/shortlinks.mjs mint rs https://researchsnacks.semanticmachines.fyi/<id>/`, commit and deploy that repo (`shortlinks/README.md`), then add `shortlink: rs-xxxx` to the entry. It becomes `semanticmachines.fyi/rs-xxxx` on every chart image; `bun run check:release` fails for an entry without one or not registered there.
4. Chart PNGs: after creating or regenerating any `charts/*.png`, run `python3 scripts/stamp-charts.py` (needs Pillow: `pip install -r scripts/requirements.txt`) to add the footer "Research Snacks · Dominik Lukeš · semanticmachines.fyi/rs-xxxx"; stamping replaces an earlier footer. `bun run check` fails if a PNG lacks the current footer. Live charts, infographic panels and every PNG get a Copy image button from `src/scripts/chart-share.ts`. The medicine tool's two HTML charts get theirs from `scripts/assets/tools/medicine-training-routes/copy-image.js`, which paints the page's boxes onto a canvas (`prepare-site.ts` injects its script tag, with the entry's short link, into the built tool; the generated tool HTML stays identical to its source commit). Charts are fitted to their column by narrowing the plot; labels are never truncated.
5. Privacy check before commit: no personal names, machine nicknames/hostnames, file paths, email addresses, account or plan details, private document titles or content. The build rejects local paths, emails and hostnames in every text file under `entries/`; it cannot catch the rest, so read the entry.
6. Prose: short and literal, British spelling; `dominik-writer` for longer write-ups.
7. `bun run check`, then check the entry headlessly (`bun run check:release`). Check charts and data/code links. Commit, push, `scripts/deploy.sh --production` from clean `main` (needs `CLOUDFLARE_ACCOUNT_ID=b6ae5bced06492ee6f0c8f92776804da` if several accounts). Check the entry URL (https://researchsnacks.semanticmachines.fyi/<id>/) returns 200.

## Notes

- Id (with its date) is the URL; keep it stable.
- `site/` git-ignored. Licence: content CC BY 4.0, code MIT.
- One-off setup (Pages project, custom domain, DNS) is not scripted.

## Astro and shared web patterns

- `src/lib/content.ts` owns frontmatter/privacy validation, Markdown, references, figures and TOC. `scripts/prepare-site.ts` copies assets to ignored `.generated/public/`; Astro writes `site/`. `entries/` and `content/about.md` stay canonical.
- Kit copies in `src/scripts/kit/` and `src/styles/kit/dialog.css` are unchanged. Wrap them in the site script; never edit a copy. The legacy `/copy.js` URL is retained, while new pages use the bundled kit.
- `/rss.xml` contains complete entry summaries, dates, links and category/tag labels. Every Astro page advertises it. Markdown counterparts, `/llms.txt`, JSON-LD and `/search-index.json` serve agents.
- `bun run check` builds and checks types, citations, RIS, privacy, local links/anchors and RSS. `bun run check:release [preview-url]` runs headless Chromium checks; nothing visible may launch. `scripts/deploy.sh --preview` publishes the feature branch; production requires clean `main`. When several agents share this checkout, commit only with explicit paths (`git commit -m … -- <your paths>`; never `git add -A` or `git commit -a`, which sweep up other agents' staged files), push, then build and deploy production from a fresh clone of origin/main in a scratch folder, and delete it after.
- Migration contract and evidence: `docs/parity-research-snacks-astro.md`. Baseline source: commit `9af527d`; all existing output paths must remain valid. Keep source entry files and their downloadable assets unchanged during framework work.
