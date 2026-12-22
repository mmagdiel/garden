# mmagdiel.dev

Read `../docs/SPEC.md` through section 12 before creating or changing a page. It is the source of truth for the design.

- Code, names, comments, docs and commits in English. Only visitor-facing text and URLs follow the language of the page.
- Compose with `src/components/`. The page `/en/styleguide/` shows them all.
- Colors only by role (`text-brand`, `bg-subtle`). No hex, no `dark:` for color, no Tailwind palette.
- `solid` buttons lead: the main action of a view. `signature` buttons are kept for the personal invitation ("Let's talk").
- Projects are the home page. Menu: Learn, Blog, Notes, Talks, About.
- Everything in Spanish (`/`) and English (`/en/`), with URLs from `src/i18n/index.ts`.
- Do not make up facts about Magdiel. Never publish his national ID, address or phone number.
- When done: `npm run check`, `npm run build` and the checklist in section 12.

## How we work

- Trunk-based: work directly on `main`. No branches, worktrees or pull requests unless Magdiel asks.
- Small commits, one change each. `npm run check` and `npm run build` must pass before each push.
- Push after every commit, so Magdiel can follow the progress.
- Undo with `git revert`. Never force push or rewrite history.
- After each push, tell Magdiel in Spanish, in a few plain lines: what changed, which URL to open to see it, and what comes next.
- Ask one question at a time, in simple words, with a recommendation.
- Before publishing the site, list any links that still lead to a 404.
