# SPEC · mmagdiel.com design system

Version 4 · Astro 7 + Tailwind CSS 4 · site in Spanish and English, code and docs in English.
This document is for an agent starting with no context. Read it through section 12 before writing code. The appendices are reference code: if you have the repository, open the files there and skip them.

## 0. How to work

The repository already contains the whole system, running. Your job is to build pages with these pieces.

1. **Use the components that exist.** Before writing markup, look in section 6. `/en/styleguide/` (`/guia-de-estilos/` in Spanish) shows all of them in both modes.
2. **Use roles, never values.** No hex, no `rgb()`, no loose px sizes, no arbitrary color values. Tailwind's default palette is off: `bg-red-500`, `text-gray-600`, `shadow-lg` or `rounded-2xl` generate nothing, on purpose.
3. **Do not use `dark:` for color.** Roles switch on their own. `dark:` is only for swapping an image or an icon.
4. **If a piece is missing,** compose it from what is there. If that is not enough, create it in `src/components/ui/` with the same roles, then add it to the styleguide and to section 6.
5. **Do not make up data.** No invented projects, figures, testimonials or social links. Ask Magdiel. Mark placeholder text as sample text.
6. **Every page exists in both languages** (section 8).
7. **Finish with the checklist in section 12.**

```bash
cd frontend
npm install
npm run dev      # http://localhost:4321  ·  styleguide at /en/styleguide/  ·  `make api` for the forms
npm run check    # types: must report 0 errors
npm run build
```

Versions tested together: Node 22.23.4 or later, astro 7.5, tailwindcss and @tailwindcss/vite 4.3, @astrojs/mdx 8.2. Tailwind runs through the Vite plugin; there is no `tailwind.config.js` and there should not be one.

`npm audit` reports five moderate vulnerabilities in `svgo`, a dependency of Astro. Do not run `npm audit fix --force`: it downgrades Astro to version 5 and breaks the project. Update Astro when a fix is released.

### Language rule

| What | Language |
|---|---|
| File names, components, props, classes, tokens, variables, comments, errors | English |
| Docs, commit messages, branch names, pull requests | English |
| Text a visitor reads, and public URLs | The language of the page: Spanish or English |

Visible text never lives loose in a component: shared strings go in `src/i18n/index.ts`, page copy goes in the view's `copy` object, content goes in the collections. The only Spanish file names are Spanish content files and route folders, because they become the URL.

## 1. Who Magdiel is and what the site must do

Magdiel Márquez Hernández is a mathematician and developer with more than ten years of experience. He presents himself as a **Forward Deployed Engineer** with a creative side: he takes technical solutions into the real world. He lives in Bogotá. He wants to do a PhD in AI and become a Google Developer Expert, so he will publish a lot: articles, tutorials, videos and talks.

The site must achieve three things. The first one decides when they compete:

- **It gets leads:** people who want to develop a project leave their phone number. Every page carries the forms, right after its main content.
- A visitor understands within seconds what he does, and sees real projects. **That is why projects are the home page.**
- His content **is recognized at a glance**, on the site and outside it.

Tone: expert, warm and direct. First person. He explains, he does not show off.

Public facts you may use: Bachelor of Mathematics (Universidad de Carabobo, 2013), master's degree in Clean Technologies (Universidad Santo Tomás, 2025), and the jobs, dates and figures in `src/data/career.ts`, taken from his résumé. Confirm anything else with him before publishing it. Describe the clients of his employers, do not name them.

**Never publish** his national ID number, address or phone number, even if they appear in his résumé. The email to show is in `src/lib/site.ts`. His résumé PDFs stay out of git: the repository is public. Do not use Google Developer Experts logos or badges until he is one.

### The brand signs

These make a piece recognizable. A good page uses at least three. None of them is distorted or recolored outside the roles.

| Sign | What it is | Where |
|---|---|---|
| Logo | An M and a hexagon in one open stroke | Header, favicon, avatars |
| Signature frame | A rectangle in one gesture, thick at the start and thin at the end | The invitation to talk, and cards |
| Brand stroke | A bar that starts round and ends in a point | Under the home headline, current page, tabs, covers |
| Green on cream or ink | Emerald as the only dominant color | Everywhere |
| Fraunces | High contrast serif | Headings only |
| Code on ink | Dark blocks in both modes | Articles, videos |
| Handwritten signature | Where the frame and the stroke come from | Footer, covers |

Do not invent other decoration: no background gradients, blobs, patterns, or emoji as icons.

### Logo

- `<Logo />` inherits its color. Use it in `text-brand-decor` (the default), which is `#076B4E` on light and `#2BC188` on dark. In one-color print, black or white.
- In the header it goes with the name "mmagdiel" in Fraunces 600, 10px apart. That lockup is the link to the home page.
- Alone from 24px up. Clear space around it: a quarter of its width.
- Do not outline it, fill the hexagon, rotate it, or put the signature frame around it.
- The logo identifies the site; the handwritten signature signs a piece. Do not place them side by side outside the styleguide.
- Source: `src/assets/brand/logo.svg`. The favicon is the same path in `public/favicon.svg`.

## 2. The color rule

Each color has a few jobs and one token for each. There is no list of forbidden pairs to remember: if you use the token for the job, contrast is already solved in both modes.

| Job | Token | Step light / dark | Contrast |
|---|---|---|---|
| **Write** colored text at any size | `text-{color}` | 800 / 300 | ≥ 7:1 (AAA) |
| **Decorate** frames, icons, strokes, borders | `bg-`, `text-` or `border-{color}-decor` | 600–700 / 400 | ≥ 3:1. Never for text |
| **Soft background** of badges and alerts | `bg-{color}-soft` | 100 / 950 | with `text-{color}` on top, ≥ 7:1 |
| **Emphasize** a title inside a soft background | `text-{color}-strong` | 950 / 50 | ≥ 11:1 |
| A colored word in a heading of 24px or more | `text-{color}-heading` | 700 / 400 | ≥ 4.5:1 |
| **Fill** a button or an active chip | `bg-{color}-solid` + `text-on-solid` | 800 / 300 | ≥ 7:1 |

On hover and on press the color **moves away from the background**: it darkens on light (800 → 900 → 950) and lightens on dark (300 → 200 → 100). It never loses contrast.

`{color}` is one of these. Hex values are light / dark and only for reference:

| Color | Write and fill | Decorate | Soft background | Worst contrast when writing |
|---|---|---|---|---|
| `brand` (emerald) | #06543E / #5DD8A6 | #076B4E / #2BC188 | #C9F5E0 / #04261D | 7.5 / 8.4 |
| `accent` (copper) | #632616 / #FD9B79 | #A5411F / #E36C45 | #F7D2C2 / #310F07 | 9.7 / 7.2 |
| `tech` (cyan) | #08455A / #57BFE0 | #0B6F92 / #25A4CD | #C5E9F4 / #02212D | 8.8 / 7.0 |
| `warning` (honey) | #523702 / #EFBA64 | #8E6309 / #E1A01E | #FCE8CA / #261800 | 9.3 / 8.4 |
| `danger` (red) | #760234 / #FE94AE | #A32940 / #ED5F72 | #FCCED0 / #350917 | 9.7 / 7.1 |
| `neutral` (cocoa) | #382E26 / #C9BAA9 | #6A5A4A / #A89684 | #F1EBE4 / #1B2A23 | 11.1 / 7.9 |

When to use each one:

- **brand** (green): links, actions, current page, success. The default color.
- **accent** (copper): what stands out. Eyebrows, one conversion CTA, the home stroke, "new" or "featured". Little of it: around 10% of the view.
- **tech** (cyan): only AI, research and informational messages. On an AI page it replaces copper; the two do not compete as accents in the same view.
- **warning** (honey): warnings. Never decorates.
- **danger** (wine red on light, pink on dark): errors and destructive actions. Never decorates and is never a chart series.
- **neutral** (cocoa): badges with no special meaning.

### Surfaces and text

| Utility | Use |
|---|---|
| `bg-page` | The page. Cream on light, greenish ink on dark |
| `bg-surface` | Base card, fields, dialogs |
| `bg-subtle` | A section that needs to stand apart |
| `text-heading` | Headings and strong text |
| `text-body` | Everything else. Already the default color |
| `border-line`, `border-line-strong` | Decorative dividers |
| `border-field-border` | Field borders: the only thing that delimits them |

There are only two levels of neutral text. There is no "light gray" for metadata: hierarchy comes from size (`text-sm`) and weight.

Color is never the only message: links inside a paragraph are underlined, and success, warning, error and info always carry their icon.

### Forcing a mode on a block

`data-theme="dark"` or `data-theme="light"` on any element switches everything inside it. Useful for a dark band on a light page. At most once per page.

### Charts

Series in this order: `series-1` to `series-5`, and `series-other` for the rest. Five at most. Label directly on the line or bar. The same data always has the same color.

## 3. Typography

| Role | How | Size | Details |
|---|---|---|---|
| Display | `<PageHeader large>` | 40 → 64px | Fraunces 600. Home only |
| H1 | `<h1>` or `<PageHeader>` | 32 → 48px | Fraunces 500. One per page |
| H2 | `<h2>` | 24 → 32px | Fraunces 500 |
| H3 | `<h3>` | 22px | Hanken Grotesk 600 |
| Lead | `text-lg` | 18px | Under the H1. Also the body of articles |
| Body | default | 16px | Hanken Grotesk 400, `max-w-reading` at most |
| Small | `text-sm` | 14px | Dates, hints, buttons |
| Smallest | `text-xs` | 12px | Pills and eyebrows only |
| Code | `font-mono` | 15px | JetBrains Mono |

- `h1`, `h2` and `h3` are already styled: do not add size classes.
- Fraunces is never used in paragraphs, buttons or menus. Card titles are the exception, and they bring it with them.
- Sentence case everywhere. Uppercase only in the eyebrow, applied with CSS.
- Weights: 400, 500 and 600. No others.
- **Eyebrow** (`eyebrow` in `<PageHeader>`): a role or category that adds something ("Forward Deployed Engineer", "Case study"). Not in every section.

Fonts are served from the site with Fontsource. Do not link Google Fonts.

## 4. Space, shape, elevation and motion

**Space.** Tailwind's 4px base; prefer 1, 2, 3, 4, 6, 8, 12, 16 and 24 (4 to 96px). Inside a card the component decides. Between sections, `py-section` (64 → 112px), already applied by `<Section>`.

**Widths.** `max-w-page` (1152px) for the page and `max-w-reading` (672px) for reading. Side margin: 16px on mobile, 24px from `md`.

**Radii.** `rounded-sm` 6 (fields), `rounded-md` 10 (buttons, code), `rounded-lg` 16 (cards), `rounded-xl` 24 (dialogs), `rounded-full` (pills). The quote uses 20 · 4 · 20 · 20: three round corners and one almost sharp.

**Shadows.** `shadow-1` at rest, `shadow-2` raised, `shadow-3` floating. On dark, height comes mostly from the surfaces.

**Motion.** Three durations and three curves:

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 120ms | Press, toggle a chip |
| `--duration-base` | 200ms | Hover, borders, shadows |
| `--duration-slow` | 280ms | Panels, dialogs, stroke |
| `ease-out` | (.2, 0, 0, 1) | Default |
| `ease-in-out` | (.4, 0, .2, 1) | Things that enter and leave |
| `ease-stroke` | (.34, 1.2, .64, 1) | Frame and stroke only: a slight bounce, like a pen flick |

Only `transform`, `opacity`, colors and shadows are animated; the button glint and the drawing of the frame are the two exceptions. Nothing appears on scroll: content is visible from the first load. With `prefers-reduced-motion` everything stays still; `global.css` already handles it.

**Stacking.** Header 100, toasts 400. The menu and dialogs use the browser's top layer and need no `z-index`.

## 5. The two pieces that define the brand

### 5.1 Button

How to choose: **solid leads, signature invites to talk.** The main action of a view is solid. The frame is kept for the personal invitation, so it stays special.

| Variant | What for | Where | Sizes |
|---|---|---|---|
| `signature` | Invite to talk: "Let's talk", "Invite me", "Write to me" | Header of a page, leading to `#talk`. Never inside a `signature` card | md 44px, lg 52px |
| `solid` | The main action: "See projects", "Read the article", send, save, delete | Hero, `signature` cards, forms, dialogs, tools | sm 32, md 40, lg 48 |
| `text` | Tertiary: "Read the blog", "Cancel" | Next to the other two | any |
| `icon` | Copy, close, open menu | Bars; requires `aria-label` | 44px |

```astro
<Button size="lg" href="#projects" icon="arrow-down" iconEnd>See projects</Button>
<Button variant="signature" size="lg" href="#talk" icon="arrow-down">Let's talk</Button>
<Button type="submit" icon="send">Send message</Button>
<Button color="danger" data-open="delete-draft">Delete draft</Button>
<Button loading>Sending</Button>
```

Rules:

- One `signature` button per page, and never inside forms, dialogs or `signature` cards: a frame inside a frame cancels both.
- One large `solid` button per section leads. Pair it with a `text` button, not with another `solid`.
- `danger` never uses the frame (the component throws). If it deletes data, confirm with `<Dialog>`.
- The label is a verb that says what happens: "Send message", not "OK".
- If it navigates, it is a link (`href`). If it changes something, it is a button.
- Do not disable the submit button to signal errors: let people press it and show what to fix.

**Solid has height.** It is not flat: it looks like a key. Everything is in `components.css`:

| Layer | Light | Dark |
|---|---|---|
| Light on top | The 400 of its color at 14%, gone at 62% of the height | The 50 of its color at 42% |
| Bright edge on top, 1px | 400 at 55% | White at 70% |
| Lip at the bottom, 2px | 950 at 55% | Black at 20% |
| Shadow | Tinted with its own color | Black |

| State | What happens | Time |
|---|---|---|
| Hover | Rises 1px, the shadow grows and a **glint** crosses once, behind the label | 200ms, glint 600ms |
| Press | Sinks 1px, loses the light, and the shadow goes inside | 120ms |
| Keyboard focus | 3px ring, 4px away. Not animated | instant |
| Loading | Spinner before the label, `aria-busy`. Keeps its color | — |
| Disabled | 45% opacity, no height | — |

Do not raise the light above 14% on light mode: with green, white text would drop below 7:1.

**Signature has no background, ever.** Its border is the frame. On hover the frame is drawn again (420ms) and the arrow moves 3px: right, or down if the link points to an anchor on the same page. While loading, the frame draws and erases itself in a loop.

### 5.2 Signature frame

A rounded rectangle drawn in a single gesture: it starts thick and round at the top left, goes down, runs along the bottom, tapers on the way up the right side and leaves thin along the top. The top left corner **stays open**.

**How to add it.** Components already bring it. On your own element: `data-frame` (automatic radius) or `data-frame="16"` (fixed radius). Its color is `--frame-color`. `Base.astro` calls `mountFrames()` on load; if you add elements later, call it again, it does not duplicate.

**Why it is code and not an SVG.** A stretched SVG distorts the weight and the corners as soon as the ratio changes. `src/lib/signature-frame.ts` computes it for the exact size and recomputes it when the element resizes.

| Parameter | Default |
|---|---|
| `weight`, at the start | 10% of the short side, between 3 and 8px |
| `endWeight` | 28% of the above, 1.5px at least |
| `radius` | 22% of the short side, 24px at most. Cards use 16px |
| Where it tapers | From the bottom right corner to a third of the way along the top |

**Where it goes:** `signature` buttons, `signature` cards, and `interactive` cards on hover.

**Where it does not:**

- Around something with its own background (a photo, a surface, an avatar, a thumbnail). A gap shows between the background and the frame; it was tried and rejected.
- Under 44px tall: the thin end disappears.
- In honey, red or neutral.
- On everything at once: two `signature` cards per view at most.

For Figma, video or an image, generate a standalone SVG at the exact size with `signatureFrame({ width, height }).svg('#076B4E')`. Appendix A has the code and a sample 200 × 52 SVG.

## 6. Components

All in `src/components/`. Import them with `@/components/...`.

### ui/ · pieces

| Component | Main props | When |
|---|---|---|
| `Button` | `variant`, `color`, `size`, `icon`, `iconEnd`, `loading`, `href` | Section 5.1 |
| `Card` | `variant`: base, interactive, signature · `color`: brand, accent, tech · `title`, `href`, `level` · slots `top` and `footer` | See below |
| `Badge` | `color`: neutral, brand, accent, tech, success, warning, danger, info | A status or a fact. Not clickable. Message colors add their own icon |
| `Tag` | `href`, `tech` | Link to a topic: `#rag`. In mono |
| `Chip` | `active` + button attributes | A filter you toggle. Uses `aria-pressed` |
| `Alert` | `type`: success, warning, error, info · `title` | A message inside the page |
| `Field` | `id`, `label`, `type`, `hint`, `error`, `options`, `required` | Every form field |
| `Choice` | `id`, `label`, `options`, `error`, `required` | One answer out of a few, as radio pills. With an `icon` in every option they become tiles. More than six: `Field` with `select` |
| `CodeBlock` | `file`, `lang`, `code` or a ``` block inside | Code with a file name and a copy button |
| `Pre` | — | Turns the plain ``` blocks of an MDX body into `CodeBlock`: `<Content components={{ pre: Pre }} />` |
| `FootnoteRef`, `Footnote` | `mark`: `*`, `**`, `***` | A clarification that does not interrupt the text. The mark goes in the sentence, the note at the end of the MDX file |
| `Tabs` | `id`, `label`, `items`, one slot per item | Equivalent alternatives (npm / pnpm, the forms of `LeadBand`) |
| `Steps` | `label`, `back`, `next`, `items`, one slot per item, slot `submit` | A short form, one question at a time. A tap on a `Choice` moves on; the keyboard uses Next. Sending with something missing goes back to that step. Two to four steps |
| `Dialog` | `id`, `title`, slot `actions` | Confirm. Opens with `data-open="id"`; closes with `data-close`, Esc or a click outside |
| `Quote` | `author`, `source` | One highlighted sentence. One per page |
| `Breadcrumbs` | `items`: `label`, `href` | Second level pages |
| `Pagination` | `current`, `total`, `prevUrl`, `nextUrl` | Long lists, with `paginate()` |
| `Cover` | `title`, `topic`, `color` | 16:9 image for articles and videos (section 9) |
| `Logo` | `class` | Section 1 |
| `Signature` | `class` | The signature. `class="w-44 text-brand-decor"` |
| `Icon` | `name`, `label` | Tabler outline |

Standalone classes: `brand-stroke`, `eyebrow`, `link`, `count`, `prose`. Toasts: `toast('Link copied', 'success')` from `@/lib/toast`; errors do not close by themselves.

**Card, which one:**

- `base`: informs, not clickable. Has a surface, a border and a shadow. The author bio and the article sidebar use it.
- `interactive`: leads to a **single** place. At rest, thin border and no background; on hover or focus the border becomes the frame. No links or buttons inside: the whole card is the link. Topics go as `Badge`, not `Tag`.
- `signature`: the most important thing in the view, with the frame always on. One `solid` button is allowed here.

**Pills, which one:** not clickable, `Badge`. Leads to another page, `Tag`. Filters what is on screen, `Chip`. Two badge colors per card at most, besides neutral.

**Field:** the label is always visible; the placeholder is an example, not a replacement. The error shows when leaving the field and says how to fix it ("Add a domain, like .com"). The component already validates with native rules (`required`, `type`, `pattern`).

**Icons:** names from https://tabler.io/icons, outline only, at 16, 18 or 20px with a 1.75 stroke. An icon that does not exist stops the build. Do not mix libraries or draw icons with the signature gesture: it does not show at that size.

### site/ · structure

| Component | Notes |
|---|---|
| `Header`, `Footer` | Added by `Base.astro`. Do not import them in pages |
| `PageHeader` | `title`, `eyebrow`, `lead`, `large`, `tech`, slots `title`, `before`, `actions`. First thing on every page |
| `Section` | `title`, `id`, `background`: page or subtle, slot `link`. Everything else on the page goes inside one |
| `ThemeToggle` | Lives in the header |
| `WhatsAppButton` | Needs `whatsapp` in `src/lib/site.ts`. Empty: hidden in a build, demo link in development |

### forms/

| Component | Notes |
|---|---|
| `LeadBand` | **On every page**, right after the main content: `Base.astro` adds it. A card with tabs for the project assessment, a message and the newsletter. Its anchor is `#talk`. What must go below it uses `slot="after"` |
| `NeedsForm` | Three questions in `Steps`, then name and phone. The promise: Magdiel contacts them to talk about the project |
| `ContactForm` | Name, email and message |
| `Newsletter` | Full band in blog and notes, also added by `Base.astro`. There `LeadBand` drops its newsletter tab |
| `NewsletterForm` | The email field that both share |
| `FormShell` | What they share: sending, answers and the bot trap. `collection` says where the data goes; `src/lib/forms.ts` sends it to the backend. It thanks only when the server confirms. If it fails, the form keeps the data and shows the email |

**Header.** 64px (56 on mobile), sticky. Transparent at the top; after scrolling 8px it takes the page background and a line. Order: logo and name on the left, then menu, language, theme on the right.

- **Menu:** Aprende · Blog · Notas · Charlas · Sobre mí (Learn · Blog · Notes · Talks · About). Its order is `menu` in `src/i18n/index.ts`. It lists all of them, including sections still to be built. Before publishing, check that no link leads to a 404.
- **Projects are not in the menu.** They are the home page, and the logo leads there. The signature in the footer leads there too.
- The current section is green with the stroke under it: `aria-current="page"` on the section itself and `"true"` on its inner pages.
- Under 768px the menu moves to a panel that slides in from the right.
- Do not add a CTA to the header: the hero's is the one that leads.

**Footer.** One, the same on every page, and compact: two rows with no line between them. First row: the handwritten signature, which links to the projects, over the name on the left; on the right, the contact links (GitHub, LinkedIn, email) with their Tabler icons and a visible label, over the links to the style guide and the menu sections. The style guide shows recruiters a whole design system at work. Second row: the copyright and the closing line ("Built with intention. Written with curiosity." / "Hecho con intención. Escrito con curiosidad."). Under 768px everything stacks on the left. Links and email come from `src/lib/site.ts` (`social`, `email`); empty ones are not rendered. Every text is in the page's language: never mix languages on the same page.

### content/ · cards for lists

| Component | For |
|---|---|
| `FeaturedProject` | The project that leads the home page. Wide `signature` card with a button |
| `ProjectCard` | Every other project |
| `Shots` | Screenshots inside a project, wider than the text. `items`: `src`, `alt`, `title`, `text` · `kind`: screen (pairs, 4:3) or phone (four, portrait). Visible at once, never a carousel: recruiters scan |
| `ArticleCard` | Blog posts and notes: `{...articleCard(entry, lang)}` from `@/lib/content` gives it everything |
| `FeaturedArticle` | The newest post, at the top of the blog. Wide `signature` card with its cover |
| `ListTools` | Search, topic chips with counts and sort order for a grid. `target` = id of the grid, `label`, `topics` |
| `MediaCard` | Learn and talks: cover, title and a line of data in `meta` |
| `TopicFilter` | Chips that filter a grid. `target` = id of the grid, `topics` |

They take collection data directly. With the `ai` topic they turn tech on their own.

```astro
<TopicFilter target="post-grid" topics={['ai', 'web']} />
<div id="post-grid" class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {posts.map(p => <ArticleCard {...articleCard(p, lang)} />)}
</div>
```

### views/ · whole pages

A view is one page in both languages: it reads the language from the URL, and each route file only renders it. `HomeView`, `ProjectView`, `BlogView`, `NotesView`, `ArticleView` (posts and notes), `AboutView` and `NotFoundView` are done; follow them for the rest.

## 7. How to build a page

The view, `src/components/views/BlogView.astro`:

```astro
---
import Base from '@/layouts/Base.astro';
import PageHeader from '@/components/site/PageHeader.astro';
import Section from '@/components/site/Section.astro';
import ArticleCard from '@/components/content/ArticleCard.astro';
import { getLang } from '@/i18n';
import { articleCard, listEntries } from '@/lib/content';
const lang = getLang(Astro.url);
const copy = {
  es: { title: 'Lo que aprendo llevando IA a producción', lead: 'Artículos con código que puedes probar.', all: 'Todos los artículos' },
  en: { title: 'What I learn shipping AI to production', lead: 'Articles with code you can try.', all: 'All articles' },
}[lang];
const posts = await listEntries('blog', lang);
---
<Base title="Blog" description={copy.lead} section="blog">
  <PageHeader title={copy.title} lead={copy.lead} />
  <Section title={copy.all} id="posts">
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map(p => <ArticleCard {...articleCard(p, lang)} />)}
    </div>
  </Section>
</Base>
```

The two routes, `src/pages/blog/index.astro` and `src/pages/en/blog/index.astro`, are identical:

```astro
---
import BlogView from '@/components/views/BlogView.astro';
---
<BlogView />
```

`Base` sets title, description, canonical, hreflang, Open Graph, a theme that does not flash, header, footer and the skip link.

Composition:

- Align left. Centering is for empty states.
- Vary the rhythm: do not stack three-card grids one after another. Alternate a grid, a block of text, a wide `signature` card.
- One idea per section, stated in its H2. "Three projects in production" says more than "My projects".
- Do not nest cards.
- Grids: 1 column on mobile, 2 from `sm`, 3 from `lg`. If a single card is left on the last row of the desktop view, change the number of columns.
- No giant figures, filler sentences, or sections that repeat the previous one.
- JavaScript only when needed, in the component's `<script>`. Do not add React or any UI library without asking.

### Pages

| Page | Spanish / English URL | Goal | Sections | Main action | Status |
|---|---|---|---|---|---|
| Home = Projects | `/` · `/en/` | Know who he is and see proof | Hero · featured project · project grid (filter from 6 projects up) | solid: See projects | **Built**, three real projects so far |
| Project | `/proyectos/x/` · `/en/projects/x/` | Show judgment | Large image · problem · what I did, with `Shots` of the real product · decisions and trade-offs · outcome · demo or code · next project | solid: the demo or the code | **Built** |
| Learn | `/aprende/` · `/en/learn/` | Learn something concrete | Latest featured · filter · grid of tutorials, guides, courses and videos | The card | To build |
| Blog | `/blog/` · `/en/blog/` | Find an article | Latest featured (the newest one, no extra field) · search, topic filter and sort · grid, all on one page for now | The card | **Built** |
| Article | `/blog/x/` · `/en/blog/x/` | Read without distractions | Breadcrumbs · header with date and minutes · `prose`, always dominant · sidebar with summary, topics and share buttons (below the text on mobile) · author bio · related articles · closing invitation | signature: Let's talk | **Built** |
| Notes | `/notas/` · `/en/notes/` | Follow what he is exploring | Simple list by date, with its kind as a badge | The note | **Built** |
| Talks | `/charlas/` · `/en/talks/` | Watch one or invite him | Upcoming, if any · past talks with event, date, slides and video | signature: Invite me | To build |
| About | `/sobre-mi/` · `/en/about/` | Trust him | Who he is, with his LinkedIn · experience by date · education, languages and skills · Data in `src/data/career.ts` | solid: LinkedIn, signature: Let's talk | **Built** |
| 404 | `/404/` · `/en/404/` | Get back | Moly, the puppy that ate the page · one sentence and two links | solid: Go home | **Built** |

What goes where: **Learn** teaches step by step (including videos). **Blog** has long, edited articles. **Notes** are brief: a hack or a snippet, like a GitHub gist. **Talks** are given at events.

`/proyectos/` and `/en/projects/` redirect to the home page.

## 8. Two languages

- Spanish at `/`, English at `/en/`. Every URL ends in `/`.
- Section URLs live in `src/i18n/index.ts` (`routes`). Register them there and link with `routes.blog[lang]`, never with a hand-written string. For an entry, use `entryUrl(collection, id, lang)`.
- The language is read from the URL with `getLang(Astro.url)`. Interface strings come from `t(lang)`; if you add one, add it in both languages.
- Section index pages find their other language by themselves. An entry page passes `alternate={await translationUrl('blog', data.pair, lang)}`. The EN / ES link in the header leads to that same page, not to the home page.
- Untranslated content is not published in the other language with the original text: `translationUrl` returns nothing and the link goes to the section.
- Translate the meaning, not word by word. English headlines can be different.

## 9. Content and brand imagery

**Collections** (`src/content.config.ts`): `projects`, `learn`, `blog`, `notes` and `talks`. One file per language, in `src/content/blog/es/` and `src/content/blog/en/`. The `pair` field is the same in both versions and joins them. The file name is the URL.

- Files starting with `_` are ignored; `blog/es/_template.mdx` is the article template.
- `draft: true` shows an entry in `npm run dev` and never in a build. To add a project, copy both templates in `docs/templates/`: they set the sections, the captures and their sizes.
- Projects are sorted by `order`, lower first. The first one with `featured: true` leads the home page. Mark only one. Give every `image` an `imageAlt` that says what it shows. Take the captures on the development server; `url` always points to the client's production site, never to `canvastetic.cloud`, except for his own projects hosted there. Temporary exception: the clinic, until its production site is back. Never capture personal data, such as leads.
- All code in articles and notes uses `CodeBlock`. A plain ``` block becomes one on its own; write `<CodeBlock file="src/rag.ts">` around it to name the file.
- Posts and notes share these optional fields: `eyebrow`, `lead`, `takeaway`, `tags`, `concepts`, `coverTitle`, `updated`. Reading time is computed from the word count at build time: never store it.
- Until a language has entries, its section index says so.
- Publish a post in both languages at once, each with its own translated file name: the site stays symmetric and the EN / ES link always leads to the same content.
- Always list with `listEntries(collection, lang)` from `@/lib/content`: it filters by language and drafts, and sorts.

**Topics** in `src/lib/topics.ts`: ai, web, cloud, data, design, math, career. A starting list; adjust it with him and do not let it grow unchecked.

**Covers.** `<Cover>` is the 16:9 image for articles, videos and social. Its recipe, also for thumbnails made in Figma or video:

- Ink background `#0C1512`, always, even if the site is in light mode. No signature frame, no gradients.
- Title in Fraunces 600, cream `#FAF7F4`, 2 to 6 words, bottom left. At 1280 × 720 it is about 118px.
- Stroke under the title: green `#2BC188`, or cyan `#25A4CD` if the topic is AI.
- Topic at the top left, in uppercase JetBrains Mono, with the 300 of the same color.
- Signature at the bottom right in cocoa `#C9BAA9`.
- If his face appears, it goes on the right, cut out over the ink, with no border or box.

Repeating the same recipe is what makes it recognizable. Do not design a different one for each video.

**Photos and screenshots:** `rounded-lg`, no shadow or frame, with `<Image>` from `astro:assets` and alt text that says what is shown.

**Writing:** short sentences, active voice, second person when explaining. A subheading states something. Numbers carry a unit and context.

## 10. Accessibility

The system is designed to meet WCAG 2.2 AA, and its text reaches the AAA contrast level. Keep it that way:

- One `h1` per page, and no skipped levels.
- Everything works with the keyboard and the focus ring is always visible. Do not remove `outline`.
- Anything clickable measures at least 44px, or has that area around it. Links inside a line of text are the exception.
- Images have `alt`; decorative ones have `alt=""`.
- What changes without a reload is announced with `role="status"`, or `role="alert"` if it is an error.
- Without JavaScript everything can be read and navigated; the frame shows as a plain border.
- Works at 360px wide and at 200% zoom, with no horizontal scroll.

## 11. Decisions already made

Do not reopen them unless Magdiel asks:

| Decision | Reason |
|---|---|
| Projects are the home page and are not in the menu | They are the strongest proof of what he does |
| No contact page: the forms are on every page | The main goal is to get leads, and each extra click loses some |
| Learn, Blog, Notes, Talks, About | Clearer than "Lab" and "Videos and talks" |
| Code and docs in English | It is how Magdiel works |
| Green `#076B4E` on light and `#2BC188` on dark as the brand color | The fixed point of the palette |
| Write in 800 / 300 | AAA text with a single rule, no list of forbidden pairs |
| Red leans to wine and pink | With that rule, copper and red looked alike |
| Warnings in honey, not copper | Copper looked like an error |
| No separate high contrast mode | The regular palette already reaches AAA |
| No tertiary text | Two levels are enough |
| Frame with no background; not on avatars or thumbnails | A gap was visible |
| Topics and free-form tags are `Badge`, not `Tag`, until topic pages exist | A `Tag` must lead somewhere |
| Main actions are `solid`; the framed button is only for the invitation to talk | With every CTA framed, no page showed a solid button, and featured cards had a frame inside a frame |
| "Let's talk" is a `signature` button in the heading of Home and About, and leads to `#talk` | The forms already close every page, so a button there would repeat them |
| Pills without the signature gesture | They repeat a lot |
| Code always on ink | A brand sign |
| The system's theme at first, with a toggle | Respects the visitor |
| Tabler Icons outline | Round stroke that goes with Hanken Grotesk and the logo |

Out of scope for now: carousels, sortable tables, date pickers, scroll animations, page transitions. If Astro's `ClientRouter` is ever turned on, scripts must be started again on `astro:page-load`, including `mountFrames()`.

## 12. Before delivering a page

- [ ] `npm run check` and `npm run build` with no errors.
- [ ] Only components and roles. Search for `#`, `rgb(` and `dark:` in your files: there must be no colors.
- [ ] Names, comments and commits in English. Visible text in the language of the page.
- [ ] Viewed in light and dark, at 360, 768 and 1280px.
- [ ] Walked through with Tab from start to end.
- [ ] The main action is `solid`. One `signature` button per page at most, and none in forms or framed cards.
- [ ] Exists in Spanish and English, and the language link leads to the same page.
- [ ] No invented data, no unmarked filler text.
- [ ] At least three brand signs are recognizable.

## 13. How to ask for a page

```
Read docs/SPEC.md through section 12.
Build the [name] page, in Spanish and English.
Goal: [what a visitor should achieve].
Sections, in order: [list].
Content: [real copy and data, or "propose the copy and ask me for the data"].
When you finish, go through section 12 and tell me what is still pending.
```

---

# Appendices

Exact copies of the repository code, in case you work without it. The remaining components are only in the repository.

## Appendix A · Signature frame

`src/lib/signature-frame.ts`

```ts
/**
 * signature-frame.ts · mmagdiel.com
 * Draws the "signature frame": a rounded rectangle made in a single gesture.
 * It enters thick and round on the left, runs along the bottom, tapers on the
 * way up the right side and leaves thin along the top. The top left corner
 * stays open, like Magdiel's handwritten signature.
 *
 * It is computed for the exact size of each element. Do not replace it with a
 * stretched SVG: changing the ratio distorts the weight and the corners.
 *
 *   signatureFrame({ width: 200, height: 52 }).svg()  → standalone SVG (Figma, video)
 *   mountFrames()                                     → draws it on every [data-frame]
 */

export interface FrameOptions {
  width: number;
  height: number;
  /** Corner radius. Defaults to 22% of the short side, 24 at most. Cards use 16. */
  radius?: number;
  /** Weight at the start. Defaults to 10% of the short side, between 3 and 8. */
  weight?: number;
  /** Weight at the end. Defaults to 28% of the start weight, 1.5 at least. */
  endWeight?: number;
  /** Distance between outline points, in px. Higher means a lighter file. */
  step?: number;
}

type Point = [number, number];
type Segment = { length: number; start: number; at: (u: number) => { p: Point; t: Point } };

const f = (n: number) => String(Math.round(n * 100) / 100);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function signatureFrame({ width: W, height: H, radius, weight, endWeight, step = 1.5 }: FrameOptions) {
  const short = Math.min(W, H);
  const g = weight ?? Math.max(3, Math.min(8, short * 0.1));
  const ge = endWeight ?? Math.max(1.5, g * 0.28);
  const r = radius ?? Math.min(24, short * 0.22);

  // Center line: left, bottom, right and top, inset by half the weight.
  const L = g / 2, B = H - g / 2, R = W - (g + ge) / 4, T = ge / 2 + 0.5;
  const q = Math.PI / 2;

  const line = (a: Point, b: Point): Segment => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.001;
    const t: Point = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    return { length, start: 0, at: u => ({ p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], t }) };
  };
  const arc = (cx: number, cy: number, from: number): Segment => ({
    length: q * r,
    start: 0,
    at: u => {
      const a = from + q * u;
      return { p: [cx + Math.cos(a) * r, cy - Math.sin(a) * r], t: [-Math.sin(a), -Math.cos(a)] };
    },
  });

  const segments = [
    line([L, T + g * 1.1], [L, B - r]),   // down the left side
    arc(L + r, B - r, 2 * q),
    line([L + r, B], [R - r, B]),         // along the bottom
    arc(R - r, B - r, 3 * q),
    line([R, B - r], [R, T + r]),         // up the right side
    arc(R - r, T + r, 0),
    line([R - r, T], [L + g * 1.15, T]),  // out along the top, left open
  ];
  let total = 0;
  for (const s of segments) { s.start = total; total += s.length; }

  // Tapers from the bottom right corner to a third of the way along the top.
  const from = segments[3].start;
  const to = segments[6].start + segments[6].length * 0.35;

  const n = Math.max(48, Math.ceil(total / step));
  const outer: string[] = [], inner: string[] = [];
  let w0 = 0, w1 = 0;
  for (let i = 0; i <= n; i++) {
    const d = (total * i) / n;
    const s = segments.find(x => d <= x.start + x.length) ?? segments[6];
    const { p, t } = s.at((d - s.start) / s.length);
    const w = (ge + (g - ge) * (1 - smooth(from, to, d))) / 2;
    outer.push(`${f(p[0] - t[1] * w)} ${f(p[1] + t[0] * w)}`);
    inner.unshift(`${f(p[0] + t[1] * w)} ${f(p[1] - t[0] * w)}`);
    if (i === 0) w0 = w;
    w1 = w;
  }

  // Filled outline with two round ends.
  const d = `M${outer.join('L')}A${f(w1)} ${f(w1)} 0 0 0 ${inner.join('L')}A${f(w0)} ${f(w0)} 0 0 0 ${outer[0]}Z`;
  // Center line, used by the mask that animates the drawing.
  const center = 'M' + segments.map((s, i) => {
    const [x, y] = s.at(1).p;
    const first = i === 0 ? s.at(0).p.map(f).join(' ') : '';
    return first + (i % 2 ? `A${f(r)} ${f(r)} 0 0 0 ` : 'L') + `${f(x)} ${f(y)}`;
  }).join('');

  return {
    d, center, length: total, weight: g, endWeight: ge,
    svg: (color = 'currentColor') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}" fill="${color}"/></svg>`,
  };
}

let count = 0;
const mounted = new WeakSet<Element>();

function mount(el: HTMLElement) {
  if (mounted.has(el)) return;
  mounted.add(el);
  const id = `frame-${++count}`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'frame__svg frame--enter');
  svg.addEventListener('animationend', () => svg.classList.remove('frame--enter'), { once: true });
  const radius = el.dataset.frame ? Number(el.dataset.frame) : undefined;

  const paint = () => {
    // offsetWidth includes the border, so the frame covers the whole card.
    const W = el.offsetWidth, H = el.offsetHeight;
    if (!W || !H) return;
    const m = signatureFrame({ width: W, height: H, radius });
    const length = m.length + m.weight * 2;
    svg.setAttribute('width', String(W));
    svg.setAttribute('height', String(H));
    svg.innerHTML =
      `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${W + 40}" height="${H + 40}">` +
      `<path class="frame__mask" d="${m.center}" fill="none" stroke="#fff" stroke-width="${m.weight * 2}" stroke-linecap="round" ` +
      `stroke-dasharray="${length} ${length * 2}" style="--frame-length:${length}"/></mask></defs>` +
      `<path d="${m.d}" fill="currentColor" mask="url(#${id})"/>`;
  };
  paint();
  el.append(svg);
  new ResizeObserver(paint).observe(el);
}

/** Draws the frame on every [data-frame]. Safe to call more than once. */
export function mountFrames(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-frame]').forEach(mount);
}
```

Sample SVG, 200 × 52 in brand green. It shows the shape; do not stretch it.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="52" viewBox="0 0 200 52" aria-hidden="true"><path d="M0 6.97L0 13.96L0 20.95L0 27.94L0 34.93L0.83 42.72L5.95 49.44L14 52L21 52L27.99 52L34.98 52L41.97 52L48.96 52L55.95 52L62.94 52L69.93 52L76.92 52L83.9 52L90.89 52L97.88 52L104.87 52L111.86 52L118.85 52L125.84 52L132.83 52L139.82 52L146.81 52L153.8 52L160.79 52L167.78 52L174.77 52L181.76 52L189.16 51.81L196.68 47.98L200.6 40.54L200.76 33.1L200.65 26.11L200.53 19.12L200.38 12.02L197.44 4.5L190.78 0.07L183.32 -0.36L176.33 -0.2L169.34 -0.05L162.35 0.09L155.36 0.21L148.37 0.32L141.38 0.41L134.39 0.47L127.4 0.5L120.42 0.5L113.43 0.5L106.44 0.5L99.45 0.5L92.46 0.5L85.47 0.5L78.48 0.5L71.49 0.5L64.5 0.5L57.51 0.5L50.52 0.5L43.53 0.5L36.54 0.5L29.55 0.5L22.56 0.5L15.57 0.5L8.58 0.5A0.75 0.75 0 0 0 8.58 2L15.57 2L22.56 2L29.55 2L36.54 2L43.53 2L50.52 2L57.51 2L64.5 2L71.49 2L78.48 2L85.47 2L92.46 2L99.45 2L106.44 2L113.43 2L120.42 2L127.4 2L134.39 2.03L141.38 2.09L148.37 2.18L155.36 2.29L162.35 2.41L169.34 2.55L176.33 2.7L183.32 2.86L189.74 3.45L194.4 6.85L196.25 12.23L196.12 19.12L196 26.11L195.89 33.1L195.65 39.61L193.08 44.3L188.32 46.68L181.76 46.8L174.77 46.8L167.78 46.8L160.79 46.8L153.8 46.8L146.81 46.8L139.82 46.8L132.83 46.8L125.84 46.8L118.85 46.8L111.86 46.8L104.87 46.8L97.88 46.8L90.89 46.8L83.9 46.8L76.92 46.8L69.93 46.8L62.94 46.8L55.95 46.8L48.96 46.8L41.97 46.8L34.98 46.8L27.99 46.8L21 46.8L14.02 46.8L8.95 45.19L5.72 40.96L5.2 34.93L5.2 27.94L5.2 20.95L5.2 13.96L5.2 6.97A2.6 2.6 0 0 0 0 6.97Z" fill="#076B4E"/></svg>
```

## Appendix B · Button

`src/components/ui/Button.astro`

```astro
---
import type { HTMLAttributes } from 'astro/types';
import Icon from './Icon.astro';
type BaseProps = {
  /** solid = the main action. signature = the personal invitation. text = tertiary. icon = icon only, requires aria-label. */
  variant?: 'signature' | 'solid' | 'text' | 'icon';
  color?: 'brand' | 'accent' | 'tech' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  /** The icon goes before the label unless this is set. In signature it always goes last. */
  iconEnd?: boolean;
  loading?: boolean;
};
type Props = BaseProps & (({ href: string } & Omit<HTMLAttributes<'a'>, 'href'>) | ({ href?: undefined } & HTMLAttributes<'button'>));
const { variant = 'solid', color = 'brand', size = 'md', icon, iconEnd = false, loading = false, class: className, href, ...rest } = Astro.props as BaseProps & Record<string, any>;
if (variant === 'signature' && color === 'danger') throw new Error('Button: a destructive action never uses the signature frame');
if (variant === 'signature' && size === 'sm') throw new Error('Button: the signature frame needs 44px or more');
if (variant === 'icon' && !rest['aria-label']) throw new Error('Button: an icon button needs an aria-label');
const Tag = href ? 'a' : 'button';
const iconLast = iconEnd || variant === 'signature';
const attrs = href ? { href } : { type: rest.type ?? 'button' };
---
<Tag {...attrs} {...rest} data-frame={variant === 'signature' ? '' : undefined} aria-busy={loading ? 'true' : undefined}
  class:list={['btn', `btn--${variant}`, color !== 'brand' && `btn--${color}`, size !== 'md' && `btn--${size}`, className]}>
  {loading && variant === 'solid' && <span class="btn__spinner" aria-hidden="true" />}
  {icon && !iconLast && <Icon name={icon} />}
  <slot />
  {icon && iconLast && <Icon name={icon} />}
</Tag>
```

Part of `src/styles/components.css` (inside `@layer components`, with the `@keyframes` outside it):

```css
/* ---------- Signature frame -------------------------------------------------
   A rectangle drawn in one gesture: it enters thick on the left, runs along the
   bottom, tapers on the way up and leaves thin along the top. The top left
   corner stays open. src/lib/signature-frame.ts draws it on every element with
   [data-frame], at its exact size. It is never a stretched SVG.              */
[data-frame] { position: relative; --frame-color: var(--brand-decor); }
.frame__svg { position: absolute; inset: 0; overflow: visible; pointer-events: none; color: var(--frame-color); }
.frame__mask { stroke-dashoffset: 0; }
.frame--enter .frame__mask { animation: frame-enter 700ms var(--ease-out) both; }
/* Without JavaScript: a plain border. The <head> script adds the .js class. */
html:not(.js) [data-frame] { box-shadow: inset 0 0 0 1.5px var(--frame-color); }

/* ---------- Button ---------------------------------------------------------- */
.btn {
  --btn-fg: var(--brand);
  --btn-bg: var(--brand-solid);
  --btn-bg-hover: var(--brand-solid-hover);
  --btn-bg-active: var(--brand-solid-active);
  --btn-shine: var(--brand-shine);
  --btn-frame: var(--brand-decor);
  --btn-height: 40px;
  --btn-pad: 20px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--btn-height);
  padding: 0 var(--btn-pad);
  border: 0;
  border-radius: var(--radius-md);
  background: none;
  color: var(--btn-fg);
  font: 500 var(--text-sm) / 1 var(--font-sans);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out), color var(--duration-base) var(--ease-out);
}
.btn--sm { --btn-height: 32px; --btn-pad: 14px; font-size: .8125rem; }
.btn--lg { --btn-height: 48px; --btn-pad: 28px; font-size: var(--text-base); }
.btn--sm::before { content: ''; position: absolute; inset: -6px 0; }  /* 44px touch area */
.btn .icon { width: 18px; height: 18px; }
.btn:focus-visible { outline: 3px solid var(--focus); outline-offset: 4px; }

.btn--accent  { --btn-fg: var(--accent);  --btn-bg: var(--accent-solid);  --btn-bg-hover: var(--accent-solid-hover);  --btn-bg-active: var(--accent-solid-active);  --btn-shine: var(--accent-shine);  --btn-frame: var(--accent-decor); }
.btn--tech    { --btn-fg: var(--tech);    --btn-bg: var(--tech-solid);    --btn-bg-hover: var(--tech-solid-hover);    --btn-bg-active: var(--tech-solid-active);    --btn-shine: var(--tech-shine);    --btn-frame: var(--tech-decor); }
.btn--danger { --btn-fg: var(--danger); --btn-bg: var(--danger-solid); --btn-bg-hover: var(--danger-solid-hover); --btn-bg-active: var(--danger-solid-active); --btn-shine: var(--danger-shine); }

/* Solid: confirms. It has height: light on top, bright edge, dark lip and shadow. */
.btn--solid {
  background-color: var(--btn-bg);
  background-image: linear-gradient(180deg,
    light-dark(color-mix(in srgb, var(--btn-shine) 14%, transparent), color-mix(in srgb, var(--btn-shine) 42%, transparent)), transparent 62%);
  color: var(--on-solid);
  box-shadow:
    inset 0 1px 0 light-dark(color-mix(in srgb, var(--btn-shine) 55%, transparent), color-mix(in srgb, #FFFFFF 70%, transparent)),
    inset 0 -2px 0 light-dark(color-mix(in srgb, var(--btn-bg-active) 55%, transparent), color-mix(in srgb, #000000 20%, transparent)),
    0 1px 2px light-dark(rgb(21 15 11 / .22), rgb(0 0 0 / .5)),
    0 3px 8px -2px light-dark(color-mix(in srgb, var(--btn-bg) 40%, transparent), rgb(0 0 0 / .55));
}
/* Glint: a band of light that crosses once on hover. It sits behind the label. */
.btn--solid::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: linear-gradient(105deg, transparent 42%,
    light-dark(color-mix(in srgb, var(--btn-shine) 16%, transparent), rgb(255 255 255 / .45)) 50%, transparent 58%) no-repeat 130% 0 / 260% 100%;
}

/* Signature: invites. No background; the border is the frame. */
.btn--signature { --btn-height: 44px; --btn-pad: 26px; --frame-color: var(--btn-frame); }
.btn--signature.btn--lg { --btn-height: 52px; --btn-pad: 32px; }
.btn--signature .icon:last-child { transition: transform var(--duration-slow) var(--ease-stroke); }
.btn--signature[aria-busy="true"] .frame__mask { animation: frame-loading 1.4s var(--ease-in-out) infinite; }

/* Text: tertiary. The tapered underline is drawn on hover. */
.btn--text { --btn-pad: 4px; }
.btn--text::after {
  content: '';
  position: absolute;
  left: 4px; right: 18%; bottom: calc(50% - .95em);
  height: 3px;
  border-radius: 3px;
  background: currentColor;
  clip-path: polygon(0 0, 100% 40%, 100% 60%, 0 100%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--duration-slow) var(--ease-stroke);
}
.btn--text:focus-visible::after { transform: scaleX(1); }

/* Icon: square, always with an aria-label. */
.btn--icon { --btn-height: 44px; --btn-pad: 0; width: var(--btn-height); color: var(--body); }
.btn--icon .icon { width: 20px; height: 20px; }

@media (hover: hover) {
  .btn--solid:hover:not(:disabled, [aria-disabled="true"], [aria-busy="true"]) {
    background-color: var(--btn-bg-hover);
    transform: translateY(-1px);
    box-shadow:
      inset 0 1px 0 light-dark(color-mix(in srgb, var(--btn-shine) 65%, transparent), color-mix(in srgb, #FFFFFF 85%, transparent)),
      inset 0 -2px 0 light-dark(color-mix(in srgb, var(--btn-bg-active) 55%, transparent), color-mix(in srgb, #000000 20%, transparent)),
      0 2px 4px light-dark(rgb(21 15 11 / .2), rgb(0 0 0 / .5)),
      0 8px 18px -4px light-dark(color-mix(in srgb, var(--btn-bg) 45%, transparent), rgb(0 0 0 / .65));
  }
  .btn--solid:hover:not(:disabled, [aria-disabled="true"], [aria-busy="true"])::after {
    background-position: -30% 0;
    transition: background-position 600ms var(--ease-out);
  }
  .btn--signature:hover:not(:disabled, [aria-disabled="true"], [aria-busy="true"]) .frame__mask { animation: frame-draw 420ms var(--ease-stroke) both; }
  .btn--signature:hover:not(:disabled, [aria-disabled="true"], [aria-busy="true"]) .icon:last-child { transform: translateX(3px); }
  .btn--signature[href^="#"]:hover:not([aria-disabled="true"]) .icon:last-child { transform: translateY(3px); }
  .btn--text:hover::after { transform: scaleX(1); }
  .btn--icon:not(.btn--solid):hover:not(:disabled) { background: var(--subtle); color: var(--heading); }
}
.btn--signature:focus-visible .frame__mask { animation: frame-draw 420ms var(--ease-stroke) both; }

/* Press: solid sinks (loses light and shadow); the others shrink slightly. */
.btn:active:not(:disabled, [aria-disabled="true"], [aria-busy="true"]) { transform: scale(.98); transition-duration: var(--duration-fast); }
.btn--solid:active:not(:disabled, [aria-disabled="true"], [aria-busy="true"]) {
  background-color: var(--btn-bg-active);
  background-image: none;
  transform: translateY(1px);
  box-shadow: inset 0 2px 4px light-dark(rgb(0 0 0 / .45), rgb(0 0 0 / .3));
}
.btn:is(:disabled, [aria-disabled="true"]) { opacity: .45; cursor: not-allowed; box-shadow: none; transition: none; }
.btn[aria-busy="true"] { cursor: progress; }
.btn__spinner { width: 16px; height: 16px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin 700ms linear infinite; }
@media (forced-colors: active) { .btn--solid { border: 1px solid ButtonText; } }

/* Frame enter, hover and loading. Enter and draw are identical on purpose:
   with the same name the browser would not restart the animation. */
@keyframes frame-enter { from { stroke-dashoffset: var(--frame-length); } to { stroke-dashoffset: 0; } }
@keyframes frame-draw   { from { stroke-dashoffset: var(--frame-length); } to { stroke-dashoffset: 0; } }
@keyframes frame-loading {
  0% { stroke-dashoffset: var(--frame-length); }
  55% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: calc(var(--frame-length) * -1); }
}
@keyframes spin { to { transform: rotate(1turn); } }
```

## Appendix C · Logo

`src/assets/brand/logo.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 21 220 220"><path fill="currentColor" d="M199.67 224.23C201.9 223.03 204.12 221.82 206.33 220.6C209.01 219.12 211.68 217.64 214.33 216.11C221.86 211.75 228.1 207.21 231.94 199.09C233.94 194.86 234.95 190.22 235.31 185.57C235.72 180.31 235.47 175.02 235.43 169.75C235.36 159.94 235.23 150.14 235.16 140.33C235.11 132.3 235.07 124.27 235.05 116.24C235.04 110.54 235.06 104.84 234.71 99.15C234.64 98.07 234.62 96.97 234.5 95.89C234.02 91.54 232.8 87.34 230.73 83.48C228.67 79.65 225.86 76.23 222.48 73.5C217.76 69.69 211.88 66.65 206.61 63.62C199.21 59.36 191.82 55.07 184.43 50.78C176.16 45.98 167.89 41.2 159.6 36.43C154.04 33.23 147.69 29.13 141.75 26.92C137.19 25.22 132.31 24.17 127.43 24.27C123.16 24.36 118.95 25.31 114.97 26.81C109.37 28.92 104.21 32.11 99.03 35.05C93.56 38.15 88.08 41.24 82.61 44.34C73.21 49.68 63.8 55.01 54.39 60.34C51.55 61.95 48.7 63.55 45.86 65.16C41.31 67.74 36.72 70.27 32.88 73.87C28.37 78.1 24.94 83.25 23.07 89.16C21.2 95.06 20.91 101.26 20.78 107.4C20.69 111.47 20.71 115.55 20.69 119.62C20.64 131.44 20.58 143.26 20.55 155.08C20.54 160.11 20.51 165.14 20.49 170.17C20.47 175.14 20.52 180.1 20.76 185.07C20.95 189.03 21.23 192.52 22.44 196.34C24.06 201.43 26.86 206.01 30.53 209.87C32.27 211.71 34.24 213.33 36.32 214.78C40.5 217.69 45.04 220.12 49.45 222.67C53.45 224.98 57.43 227.47 61.68 229.28C64.12 230.32 66.69 231.2 69.33 231.55C79.88 232.93 90.08 227.17 94.27 217.37C95.41 214.72 96.06 211.79 96.41 208.93C96.7 206.59 96.74 204.21 96.81 201.85C96.93 197.76 96.93 193.66 96.97 189.57C97.06 179.24 97.12 168.91 97.14 158.58C97.14 156.83 97.15 155.08 97.16 153.33C97.17 151.34 97 149 98.76 147.62C99.88 146.74 101.33 146.59 102.67 147.05C103.76 147.42 104.99 148.32 105.98 148.91C107.63 149.89 109.27 150.9 110.97 151.81C112.99 152.89 115.07 153.91 117.23 154.67C127.53 158.31 137.13 156.48 146.53 151.45C147.99 150.67 149.41 149.82 150.84 148.97C152.66 147.89 155.24 145.78 157.55 146.84C158.58 147.31 159.19 149.01 159.3 150.04C159.36 150.61 159.31 151.23 159.32 151.8C159.34 153.33 159.35 154.86 159.38 156.39C159.45 160.66 159.5 164.94 159.57 169.21C159.79 183.26 159.95 197.32 160.07 211.37C160.12 216.9 160.17 222.43 160.19 227.96A10.73 10.73 0 0 0 181.64 227.71C181.4 209.58 181.07 191.46 180.71 173.34C180.59 167.3 180.45 161.26 180.31 155.22C180.25 152.58 180.37 149.87 180.02 147.24C179.47 143.12 177.91 139.04 175.48 135.66C171.45 130.06 165.25 126.47 158.36 125.89C153.63 125.49 148.93 126.54 144.68 128.58C143.56 129.12 142.52 129.84 141.46 130.48C137.17 133.08 132.51 136.34 127.24 135.98C121.57 135.59 116.6 130.85 111.53 128.68C109.19 127.67 106.77 126.94 104.23 126.66C101.2 126.33 98.15 126.45 95.19 127.21C90.47 128.42 86.26 131.08 83.06 134.74C80.28 137.91 78.37 141.88 77.51 146C76.95 148.65 77 151.36 77 154.05C77 156.06 77.02 158.08 77.02 160.09C77.04 170.13 77.08 180.18 77.08 190.22C77.08 193.92 77.1 197.61 77.01 201.31C76.97 202.96 77 204.65 76.82 206.29C76.72 207.16 76.52 208.75 76.17 209.56C75.37 211.4 73.96 212.2 71.99 212.14C69.45 212.07 56.77 204.46 53.88 202.81C48.73 199.88 43.35 197.21 41.05 191.36C40.48 189.91 40.14 188.37 40.01 186.82C39.98 186.45 39.99 185.89 39.97 185.57C39.87 183.61 39.72 181.65 39.65 179.68C39.49 175 39.52 170.32 39.5 165.64C39.45 155.33 39.4 145.02 39.38 134.71C39.36 127.42 39.32 120.12 39.3 112.83C39.29 109.7 39.29 106.57 39.42 103.44C39.5 101.4 39.6 99.32 39.98 97.31C40.64 93.79 42.09 90.61 44.58 88C47.31 85.15 50.85 83.28 54.23 81.33C56.63 79.95 59.03 78.57 61.42 77.19C69.04 72.79 76.67 68.38 84.29 63.97C91.69 59.69 99.1 55.43 106.5 51.15C108.67 49.9 110.83 48.63 113.01 47.39C115.82 45.79 118.65 44.12 121.7 43.01C124.46 42.01 127.35 41.47 130.29 41.83C136.64 42.6 142.34 46.39 147.78 49.48C159.15 55.93 170.54 62.36 181.92 68.8C187.84 72.15 193.75 75.51 199.67 78.85C202.04 80.18 204.41 81.5 206.76 82.87C208.57 83.92 210.41 85.01 212.06 86.31C213.65 87.57 215.02 89.11 216.06 90.86C217.25 92.88 218 95.17 218.26 97.5C218.55 100.05 218.64 102.65 218.72 105.21C218.84 108.92 218.89 112.64 218.94 116.35C219.06 125.42 219.18 134.49 219.36 143.56C219.53 152.36 219.74 161.16 219.91 169.96C220 174.73 220.33 179.54 220.02 184.3C219.82 187.31 219.31 190.39 217.96 193.12C217.02 195.01 215.73 196.68 214.18 198.11C211.43 200.65 208.09 202.5 204.89 204.39C200.81 206.8 196.68 209.14 192.58 211.52A7.28 7.28 0 0 0 199.67 224.23Z"/></svg>
```

## Appendix D · Tokens

`src/styles/tokens.css`

```css
/* ==========================================================================
   mmagdiel.com · tokens.css
   Layer 1 (primitives): raw values. NEVER used in components or pages.
   Layer 2 (roles): the only thing you use. Each role switches on its own with
   light-dark(light, dark), following the element's color-scheme.
   Layer 3 (@theme): exposes the roles as Tailwind utilities and turns off
   Tailwind's default palette, sizes, radii and shadows.
   ========================================================================== */

:root { color-scheme: light dark; }            /* no choice yet: follow the system */
[data-theme="light"]  { color-scheme: light; }  /* explicit choice, or a single block */
[data-theme="dark"] { color-scheme: dark; }

:root {
  /* ---- Layer 1 · Primitives ---- */

  /* Emerald · brand */
  --emerald-50: #E9FBF3; --emerald-100: #C9F5E0; --emerald-200: #95E9C3; --emerald-300: #5DD8A6;
  --emerald-400: #2BC188; --emerald-500: #0EA672; --emerald-600: #0A8862; --emerald-700: #076B4E;
  --emerald-800: #06543E; --emerald-900: #073E2F; --emerald-950: #04261D;

  /* Copper · accent */
  --copper-50: #FBEEE8; --copper-100: #F7D2C2; --copper-200: #F5C1AD; --copper-300: #FD9B79;
  --copper-400: #E36C45; --copper-500: #C7522D; --copper-600: #A5411F; --copper-700: #83321A;
  --copper-800: #632616; --copper-900: #461A0F; --copper-950: #310F07;

  /* Cyan · AI, research and info */
  --cyan-50: #E9F6FB; --cyan-100: #C5E9F4; --cyan-200: #93D6EC; --cyan-300: #57BFE0;
  --cyan-400: #25A4CD; --cyan-500: #0E89B2; --cyan-600: #0B6F92; --cyan-700: #0A586F;
  --cyan-800: #08455A; --cyan-900: #053140; --cyan-950: #02212D;

  /* Red · errors and destructive actions */
  --red-50: #FDECED; --red-100: #FCCED0; --red-200: #FCBCC6; --red-300: #FE94AE;
  --red-400: #ED5F72; --red-500: #CF4259; --red-600: #A32940; --red-700: #7F1D30;
  --red-800: #760234; --red-900: #500723; --red-950: #350917;

  /* Honey · warnings */
  --honey-50: #FDF6EC; --honey-100: #FCE8CA; --honey-200: #F6D199; --honey-300: #EFBA64;
  --honey-400: #E1A01E; --honey-500: #BF8603; --honey-600: #8E6309; --honey-700: #6D4B03;
  --honey-800: #523702; --honey-900: #382501; --honey-950: #261800;

  /* Cocoa · neutrals */
  --cocoa-50: #FAF7F4; --cocoa-100: #F1EBE4; --cocoa-200: #E2D8CD; --cocoa-300: #C9BAA9;
  --cocoa-400: #A89684; --cocoa-500: #7E6D5B; --cocoa-600: #6A5A4A; --cocoa-700: #4F4136;
  --cocoa-800: #382E26; --cocoa-900: #241C17; --cocoa-950: #150F0B;

  /* Mulberry · charts only */
  --mulberry-200: #EEA5DE; --mulberry-400: #C36BB1;

  /* Ink · dark mode surfaces, and the code background in both modes */
  --ink-base: #0C1512; --ink-surface: #14201B; --ink-subtle: #1B2A23;
  --ink-line: #2A3A31; --ink-line-strong: #3A4D43;

  /* ---- Layer 2 · General roles ---- */
  --page:        light-dark(var(--cocoa-50), var(--ink-base));        /* the page */
  --surface:   light-dark(#FFFFFF, var(--ink-surface));          /* base card, fields, dialogs */
  --subtle:        light-dark(var(--cocoa-100), var(--ink-subtle));      /* secondary areas */
  --scrim:         light-dark(rgb(12 21 18 / .55), rgb(0 0 0 / .65));     /* behind dialogs and the menu */
  --heading:       light-dark(var(--cocoa-950), var(--cocoa-50));         /* headings and strong text */
  --body:       light-dark(var(--cocoa-800), var(--cocoa-300));        /* all regular text */
  --line:        light-dark(var(--cocoa-200), var(--ink-line));      /* dividers: decorative */
  --line-strong: light-dark(var(--cocoa-300), var(--ink-line-strong));
  --field-border:  light-dark(var(--cocoa-500), var(--cocoa-400));        /* the only visible edge of a field */
  --focus:         light-dark(var(--emerald-600), var(--emerald-400));
  --on-solid: light-dark(#FFFFFF, var(--cocoa-950));                 /* text on top of any -solid */
  --selection:    light-dark(var(--emerald-100), var(--emerald-800));

  /* ---- Layer 2 · Color roles ----
     (none)    write: colored text at any size (≥ 7:1)
     -strong   emphasize: titles inside an alert or badge
     -heading  colored words at 24px or larger (≥ 4.5:1)
     -decor    decorate: frames, icons, strokes, borders (≥ 3:1). Never text
     -soft     background of badges and alerts
     -solid    fill of buttons and active chips, with -hover and -active
     -shine    highlight of solid buttons (internal) */
  --brand: light-dark(var(--emerald-800), var(--emerald-300));
  --brand-strong: light-dark(var(--emerald-950), var(--emerald-50));
  --brand-heading: light-dark(var(--emerald-700), var(--emerald-400));
  --brand-decor: light-dark(var(--emerald-700), var(--emerald-400));
  --brand-soft: light-dark(var(--emerald-100), var(--emerald-950));
  --brand-solid: light-dark(var(--emerald-800), var(--emerald-300));
  --brand-solid-hover: light-dark(var(--emerald-900), var(--emerald-200));
  --brand-solid-active: light-dark(var(--emerald-950), var(--emerald-100));
  --brand-shine: light-dark(var(--emerald-400), var(--emerald-50));

  --accent: light-dark(var(--copper-800), var(--copper-300));
  --accent-strong: light-dark(var(--copper-950), var(--copper-50));
  --accent-heading: light-dark(var(--copper-700), var(--copper-400));
  --accent-decor: light-dark(var(--copper-600), var(--copper-400));
  --accent-soft: light-dark(var(--copper-100), var(--copper-950));
  --accent-solid: light-dark(var(--copper-800), var(--copper-300));
  --accent-solid-hover: light-dark(var(--copper-900), var(--copper-200));
  --accent-solid-active: light-dark(var(--copper-950), var(--copper-100));
  --accent-shine: light-dark(var(--copper-400), var(--copper-50));

  --tech: light-dark(var(--cyan-800), var(--cyan-300));
  --tech-strong: light-dark(var(--cyan-950), var(--cyan-50));
  --tech-heading: light-dark(var(--cyan-700), var(--cyan-400));
  --tech-decor: light-dark(var(--cyan-600), var(--cyan-400));
  --tech-soft: light-dark(var(--cyan-100), var(--cyan-950));
  --tech-solid: light-dark(var(--cyan-800), var(--cyan-300));
  --tech-solid-hover: light-dark(var(--cyan-900), var(--cyan-200));
  --tech-solid-active: light-dark(var(--cyan-950), var(--cyan-100));
  --tech-shine: light-dark(var(--cyan-400), var(--cyan-50));

  --warning: light-dark(var(--honey-800), var(--honey-300));
  --warning-strong: light-dark(var(--honey-950), var(--honey-50));
  --warning-heading: light-dark(var(--honey-700), var(--honey-400));
  --warning-decor: light-dark(var(--honey-600), var(--honey-400));
  --warning-soft: light-dark(var(--honey-100), var(--honey-950));
  --warning-solid: light-dark(var(--honey-800), var(--honey-300));
  --warning-solid-hover: light-dark(var(--honey-900), var(--honey-200));
  --warning-solid-active: light-dark(var(--honey-950), var(--honey-100));
  --warning-shine: light-dark(var(--honey-400), var(--honey-50));

  --danger: light-dark(var(--red-800), var(--red-300));
  --danger-strong: light-dark(var(--red-950), var(--red-50));
  --danger-heading: light-dark(var(--red-700), var(--red-400));
  --danger-decor: light-dark(var(--red-600), var(--red-400));
  --danger-soft: light-dark(var(--red-100), var(--red-950));
  --danger-solid: light-dark(var(--red-800), var(--red-300));
  --danger-solid-hover: light-dark(var(--red-900), var(--red-200));
  --danger-solid-active: light-dark(var(--red-950), var(--red-100));
  --danger-shine: light-dark(var(--red-400), var(--red-50));

  --neutral: light-dark(var(--cocoa-800), var(--cocoa-300));
  --neutral-strong: light-dark(var(--cocoa-950), var(--cocoa-50));
  --neutral-heading: light-dark(var(--cocoa-700), var(--cocoa-400));
  --neutral-decor: light-dark(var(--cocoa-600), var(--cocoa-400));
  --neutral-soft: light-dark(var(--cocoa-100), var(--ink-subtle));
  --neutral-solid: light-dark(var(--cocoa-800), var(--cocoa-300));
  --neutral-solid-hover: light-dark(var(--cocoa-900), var(--cocoa-200));
  --neutral-solid-active: light-dark(var(--cocoa-950), var(--cocoa-100));
  --neutral-shine: light-dark(var(--cocoa-400), var(--cocoa-50));

  /* ---- Code: always on ink, the same in both modes ---- */
  --code-bg: var(--ink-surface); --code-line: var(--ink-line); --code-highlight: var(--ink-subtle);
  --code-text: var(--cocoa-50); --code-comment: var(--cocoa-300);

  /* ---- Charts: 5 series at most, in this order; red is never a series ---- */
  --series-1: light-dark(var(--emerald-600), var(--emerald-400));
  --series-2: var(--copper-500);
  --series-3: light-dark(var(--cyan-800), var(--cyan-500));
  --series-4: light-dark(var(--honey-700), var(--honey-400));
  --series-5: light-dark(var(--mulberry-400), var(--mulberry-200));
  --series-other: light-dark(var(--cocoa-500), var(--cocoa-400));

  /* ---- Elevation ---- */
  --elevation-1: 0 1px 2px light-dark(rgb(21 15 11 / .06), rgb(0 0 0 / .35));
  --elevation-2: 0 2px 8px light-dark(rgb(21 15 11 / .08), rgb(0 0 0 / .45)), 0 1px 2px light-dark(rgb(21 15 11 / .05), rgb(0 0 0 / .3));
  --elevation-3: 0 8px 24px light-dark(rgb(21 15 11 / .12), rgb(0 0 0 / .55)), 0 2px 6px light-dark(rgb(21 15 11 / .06), rgb(0 0 0 / .35));

  /* ---- Motion ---- */
  --duration-fast: 120ms;  /* press, toggle chips */
  --duration-base: 200ms;    /* hover, field focus, shadows */
  --duration-slow: 280ms;   /* panels, dialogs, stroke */

  /* ---- Stacking ---- */
  --z-header: 100; --z-toast: 400;
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }
}

/* ---- Layer 3 · Tailwind ---- */
@theme inline {
  --color-*: initial;
  --color-page: var(--page);
  --color-surface: var(--surface);
  --color-subtle: var(--subtle);
  --color-heading: var(--heading);
  --color-body: var(--body);
  --color-line: var(--line);
  --color-line-strong: var(--line-strong);
  --color-field-border: var(--field-border);
  --color-focus: var(--focus);
  --color-on-solid: var(--on-solid);
  --color-brand: var(--brand); --color-brand-strong: var(--brand-strong); --color-brand-heading: var(--brand-heading); --color-brand-decor: var(--brand-decor); --color-brand-soft: var(--brand-soft); --color-brand-solid: var(--brand-solid);
  --color-accent: var(--accent); --color-accent-strong: var(--accent-strong); --color-accent-heading: var(--accent-heading); --color-accent-decor: var(--accent-decor); --color-accent-soft: var(--accent-soft); --color-accent-solid: var(--accent-solid);
  --color-tech: var(--tech); --color-tech-strong: var(--tech-strong); --color-tech-heading: var(--tech-heading); --color-tech-decor: var(--tech-decor); --color-tech-soft: var(--tech-soft); --color-tech-solid: var(--tech-solid);
  --color-warning: var(--warning); --color-warning-strong: var(--warning-strong); --color-warning-heading: var(--warning-heading); --color-warning-decor: var(--warning-decor); --color-warning-soft: var(--warning-soft); --color-warning-solid: var(--warning-solid);
  --color-danger: var(--danger); --color-danger-strong: var(--danger-strong); --color-danger-heading: var(--danger-heading); --color-danger-decor: var(--danger-decor); --color-danger-soft: var(--danger-soft); --color-danger-solid: var(--danger-solid);
  --color-neutral: var(--neutral); --color-neutral-strong: var(--neutral-strong); --color-neutral-heading: var(--neutral-heading); --color-neutral-decor: var(--neutral-decor); --color-neutral-soft: var(--neutral-soft); --color-neutral-solid: var(--neutral-solid);
  --color-series-1: var(--series-1); --color-series-2: var(--series-2); --color-series-3: var(--series-3); --color-series-4: var(--series-4); --color-series-5: var(--series-5); --color-series-other: var(--series-other);

  --shadow-*: initial;
  --shadow-1: var(--elevation-1); --shadow-2: var(--elevation-2); --shadow-3: var(--elevation-3);
}

@theme static {
  --font-*: initial;
  --font-display: 'Fraunces Variable', Georgia, serif;
  --font-sans: 'Hanken Grotesk Variable', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono Variable', ui-monospace, monospace;
  --font-weight-*: initial;
  --font-weight-normal: 400; --font-weight-medium: 500; --font-weight-semibold: 600;

  --text-*: initial;
  --text-display: clamp(2.5rem, 5vw + 1rem, 4rem);      --text-display--line-height: 1.1;
  --text-h1: clamp(2rem, 3.5vw + .75rem, 3rem);         --text-h1--line-height: 1.15;
  --text-h2: clamp(1.5rem, 2vw + .75rem, 2rem);         --text-h2--line-height: 1.25;
  --text-h3: 1.375rem;                                  --text-h3--line-height: 1.25;
  --text-lg: 1.125rem;                                  --text-lg--line-height: 1.6;
  --text-base: 1rem;                                    --text-base--line-height: 1.65;
  --text-sm: .875rem;                                   --text-sm--line-height: 1.5;
  --text-xs: .75rem;                                    --text-xs--line-height: 1.4;

  --radius-*: initial;
  --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-xl: 24px; --radius-full: 9999px;

  --ease-*: initial;
  --ease-out: cubic-bezier(.2, 0, 0, 1);
  --ease-in-out: cubic-bezier(.4, 0, .2, 1);
  --ease-stroke: cubic-bezier(.34, 1.2, .64, 1);
  --animate-*: initial;

  --container-page: 72rem;   /* max-w-page    · 1152px */
  --container-reading: 42rem;  /* max-w-reading · 672px, about 65 characters */
  --spacing-section: clamp(4rem, 8vw, 7rem);  /* py-section */
}

/* dark: is only for things that are not color (swapping an image or an icon). */
@custom-variant dark {
  &:where([data-theme="dark"], [data-theme="dark"] *) { @slot; }
  @media (prefers-color-scheme: dark) { &:where(:root:not([data-theme]) *) { @slot; } }
}
```
