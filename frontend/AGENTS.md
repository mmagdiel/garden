# mmagdiel.com

Read `../docs/SPEC.md` through section 12 before creating or changing a page. It is the source of truth for the design.

- Code, names, comments, docs and commits in English. Only visitor-facing text and URLs follow the language of the page.
- Compose with `src/components/`. The page `/en/styleguide/` shows them all.
- Colors only by role (`text-brand`, `bg-subtle`). No hex, no `dark:` for color, no Tailwind palette.
- `signature` buttons invite, `solid` buttons confirm.
- Projects are the home page. Menu: Learn, Blog, Notes, Talks, About.
- Everything in Spanish (`/`) and English (`/en/`), with URLs from `src/i18n/index.ts`.
- Do not make up facts about Magdiel. Never publish his national ID, address or phone number.
- When done: `npm run check`, `npm run build` and the checklist in section 12.
