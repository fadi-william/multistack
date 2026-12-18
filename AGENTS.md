# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

# Multistack conventions

- Pages are `content/docs/<track>/<page>.mdx`, or one level deeper for grouped pages (`design-patterns/creational/singleton.mdx`, with the group's overview in `index.mdx`); order and titles come from each folder's `meta.json`.
- Code in several languages goes in `<CodeTabs>` / `<CodeTab lang="…">` (`components/code-tabs.tsx`), with a blank line around each fenced block. Language ids are in `lib/languages.ts`.
- Diagrams: `<Mermaid chart={"…"} />` (`components/mermaid.tsx`).
- "Export as skill" (`components/export-skill.tsx`) reads `/skill-data/<track>/<page>.json`, built by `app/skill-data/[...slug]/route.ts` with `lib/skill-markdown.ts`. Keep that transform in step with any new MDX component.
- The site is a static export for GitHub Pages: no server-only features (API routes must be static, no middleware, no redirects in `next.config`). Old MkDocs URLs are kept alive by `app/[...legacy]` using `lib/legacy-redirects.json`.
