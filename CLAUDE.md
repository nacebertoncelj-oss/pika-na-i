@AGENTS.md

# Pika na i — agent rules

Website for Pika na i, a beauty studio in Kranj (live: pikanaistudio.com). Next.js 16 (App
Router), React 19, TypeScript, Tailwind 4, Motion; every page is static. Netlify builds it with
`npm run build` (`netlify.toml`). Repo: github.com/nacebertoncelj-oss/pika-na-i. The README says
how to run it and where things are.

1. Before changing structure or content, read `NAČRT.md`. What it records as confirmed was agreed with the client; do not re-decide it, ask Nace instead.
2. Prices, service names and descriptions are never typed by hand. They come from Lime with `npm run cenik` into `data/lime-storitve.json`; do not edit that file.
3. Site text is Slovenian. Always "studio", never "salon". Names in code are Slovenian, like the existing ones.
4. Checks: after any change run `scripts/check-if-changed.sh` (type check, lint, tests) before saying the task is done. A Stop hook (`.claude/settings.json`) runs it too and does not let the session end on failing checks. To check the build use `npx next build`; `npm run build` also fetches prices from Lime.
5. A change to the price-list parser (`scripts/lime-cenik.mjs`) gets a test in `scripts/lime-cenik.test.mjs`.
6. After each finished task: commit with one plain sentence and push (project-workflow skill).
