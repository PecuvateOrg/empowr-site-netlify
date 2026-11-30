# Empowr Main Site — Context

## What This Is

The main public website for Empowr CIC. Narrative and information site — not transactional. Routes audiences to the right places and surfaces CIC reports, programme info, and contact routes.

**Status:** Live on Netlify
**Domains:** `empowrcic.org` and `www.empowrcic.org`

---

## Architecture

```
src/
  app/                    Pages (Next.js App Router)
    page.tsx              / — Home
    about/page.tsx        /about
    our-work/page.tsx     /our-work
    impact/page.tsx       /impact
    get-involved/page.tsx /get-involved
    work-with-us/page.tsx /work-with-us
    news/
      page.tsx            /news (list)
      [slug]/page.tsx     /news/[slug] (individual post)
    contact/page.tsx      /contact
    prospectus/page.tsx   /prospectus — supporter prospectus (not in nav/footer; shared as a direct link in proposals)
    layout.tsx            Root layout (nav, footer)
    globals.css           All CSS variables and base styles
  components/             Shared UI components
    layout/
      Nav.tsx
      Footer.tsx
    ui/                   Reusable UI (cards, buttons, etc.)
  lib/
    links.ts              All external URLs — update here only
  content/
    news/                 MDX files for news posts (one per post)
planning/
  site-plan.md            Full site plan and page blueprints
```

---

## Key Files

| File | Purpose |
|---|---|
| `src/lib/links.ts` | ALL external URLs — CIC report links, Heroes platform link, policy links |
| `src/app/globals.css` | All CSS variables and base styles |
| `src/app/layout.tsx` | Root layout — Nav and Footer live here |
| `planning/site-plan.md` | Full content plan, page blueprints, phase plan |
| `../workspace-docs/empowr-site-netlify/DEVLOG.md` | Session-by-session decisions and in-progress state — in the private hub, not this repo |

---

## Related Projects

| Project | Location | Relation |
|---|---|---|
| Empowr Heroes | `../empowr-heroes-nextjs/` | Donation platform — linked from Get Involved |
| LegalHub | `Pecuvate/PecuvateHub/LegalHub/` | Hosts privacy and cookie policies |

## Cross-Workspace Flows
- Content → build: read `planning/architecture/` for the target page → implement in `src/app/`
- Deploy: verify `src/` build → ops/ for Netlify deploy and Route 53 DNS cutover

## File Placement
- External URLs → `src/lib/links.ts`
- Shared TypeScript types → `src/lib/types.ts`
- Reusable components → `src/components/`
- Page files → `src/app/[route]/page.tsx`
- News posts → `src/content/news/`
- Architectural decisions → `planning/decisions/`

## Deployment
- Platform: Netlify
- Domain: empowrcic.org
- Branch: main
- Base directory: src/
