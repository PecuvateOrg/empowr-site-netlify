# Empowr Main Site — Non-Negotiables

Read before any work in this repo. Also follow `../NON-NEGOTIABLES.md`.

## Rules

- **This repository is public** (`PecuvateOrg/empowr-site-netlify`). Never create `DEVLOG.md` or `memory.md` here: both are gitignored, so a copy is silently never committed. Write session entries to `../workspace-docs/empowr-site-netlify/` in the private Empowr CIC hub.
- Never put live identifiers, unremediated security findings or commercial state in a tracked file. Before adding anything sensitive, read `../CONTEXT.md` and `~/projects/_config/guides/public-repo-collaboration.md`.

## Naming Conventions

- Components: PascalCase (`HeroSection.tsx`)
- Pages: lowercase route segment (`about/page.tsx`)
- Content files: kebab-case (`founding-story.md`)
- External link keys: camelCase in `src/lib/links.ts`
