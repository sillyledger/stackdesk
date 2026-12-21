# Stackdesk (formerly Harova) — project context for Claude Code

## What this is
Stackdesk is a public software directory — a marketing-forward positioning
tool for Ryoka's product ecosystem. It lists Ryoka's own products (Sorano,
TWO Docs, Aegos Intel, Kira) alongside third-party tools, and is the
public/promotional counterpart to Kiroka (which stays neutral and auth-gated).
Site URL comes from one constant, `SITE_URL` in `src/app/lib/site.ts`
(env `NEXT_PUBLIC_SITE_URL`, default https://stackdesk.work). Never hardcode it.

## Stack
- Next.js 14 (App Router), TypeScript, deployed on Vercel
- Repo: sillyledger/harova. Work on branches; main deploys on push.
- No test suite, no CMS — all content lives in Ryoka OS (see below)

## Data — read this before touching anything
Stackdesk has no database of its own. Every page reads live from:
https://client.ryoka.xyz/api/public/directory

This is Ryoka OS's public API, backed by Ryoka OS's Supabase project.
Admin editing of entries happens in the separate Ryoka OS repo/dashboard,
not here. Never add a local data store, mock data file, or a second
source of truth — always fetch from that endpoint.

Each directory entry:
```ts
{
  id: string
  name: string
  category: string              // legacy single-category mirror field
  categories: string[] | null   // current multi-category field
  one_liner: string
  long_description: string | null
  url: string
  type: 'ryoka' | 'affiliate' | 'neutral'
  show_on_directory: boolean
  slug: string
}
```
`category` is a legacy mirror — Ryoka OS writes `categories[0]` into it so
Kiroka keeps working unchanged. Always prefer `categories`, falling back
to `[category]` only if `categories` is empty. Use `entryCategories()`
from `src/app/lib/directory.ts` instead of re-deriving this inline.

## Design system (dark, flat)
Sharp corners, 1px borders, no shadows, no gradients. Tokens live in
`src/app/globals.css` as CSS custom properties — don't add colours or sizes:
- Colours: `--bg #1c1d21`, `--panel #141518`, `--line #2e3137`,
  `--line-strong #42464e`, `--text #f2f2f0`, `--muted #9b9ea6`,
  `--blue #7d97ff`, `--green #4fd98a`.
- Fonts (next/font/google only, in `layout.tsx` — no <link> tags):
  Fira Sans 500/600/700 = headings, tool names, wordmark;
  Open Sans 400/500/600 = body; Reddit Mono 400/500/700 = sidebar + small labels.
- Type scale: body 16px / line-height 1.75, labels 13px, ONE large title per
  page. Cards use only 16px and 13px.
- Layout: fixed 270px left sidebar. Pinned header (wordmark + collapse toggle),
  then a separately scrolling menu: Browse, Categories (expandable: top 8
  categories by listing count with a ">" on the active one, plus a "View all
  categories" link to /categories), Submit, Advertise, Get Reviewed, each with
  an icon (`components/SidebarIcons.tsx`). The sidebar is collapsible to a
  64px icon-only rail (tooltips on icons; the Categories icon links straight to
  /categories). Collapsed state is saved in localStorage via
  `lib/sidebarState.ts` (storage key in `lib/sidebarKey.ts`) and applied
  pre-paint by an inline script in `layout.tsx` as `<html data-sidebar>`.
  Under 900px it becomes a top bar (hamburger) + drawer. The category list is
  built from API data (`buildCategoryList` in `lib/categoryList.ts`), also used
  by /submit and the /categories page.
- Tool tiles: letter icon, name, ↗, one-liner, category tag(s). Whole tile
  links via the `card-link-overlay` (z-index 1); inner links (↗, category tags)
  need `position: relative; z-index: 2`. `MAX_TAGS = 2` plus a `+N` pill.
- Tool page: back link, icon + name, one-liner, tags, "About <name>", "Similar
  tools", sticky right panel (Visit website ↗, Claim / get verified →, Let us know →).
- type `ryoka` is labelled "Made by us". Never show fake or invented data.
  There are no pricing / open-source filters or tags because the API has no
  such fields; add them back only when entries carry `free_tier` / `open_source`.

## Structure rules
- Home, category and tool pages are server components that fetch on the server
  (`getEntries()`); no `'use client'` fetching in useEffect. Search/filter is the
  small client component `DirectoryBrowser`, which receives data as props.
- Fetches use `next: { revalidate: 300 }`, never `cache: 'no-store'`.

## Conventions for new code
- Shared logic goes in `src/app/lib/` (types, fetchers, slug/label
  helpers) — not redeclared per page. If you're about to copy-paste an
  interface or a LABEL_OVERRIDES map into a third file, import it from
  `lib/` instead.
- Shared UI goes in `src/app/components/`.
- Run `npx next build` before finishing any task; it must pass.
- Don't invent external URLs (e.g. for other Ryoka products) if you don't
  have them — leave a clearly marked placeholder instead of guessing a
  domain.
- Prefer editing existing files over creating parallel ones; if something
  already renders (e.g. footer, category tags), fix it in place rather
  than adding a second version.

## Company/product context (for bios, footer links, schema)
Ryoka is the parent company. Products: TWO Docs, Sorano, Aegos Intel,
Kira (renamed from Tenkaro — Tenkaro no longer exists). Kiroka is a
separate, auth-gated, neutral product — don't conflate it with Kira.
Pieter Borremans is the founder.