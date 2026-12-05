# Content

This folder holds editorial content rendered by the website.

## `blog/*.mdx`

The five resource articles (`/resources/<slug>`) are MDX files with JSX body
content. Each file exports a `meta` object (slug, title, category, reading
time, excerpt) that `lib/content/blog.ts` collects into the article registry:
the resources index, per-article metadata and static params are all derived
from it.

To add an article: create `content/blog/<slug>.mdx` with a `meta` export and
JSX body, then register it in `lib/content/blog.ts`.

## Documentation

The interactive documentation (sidebar, search, per-page TOC) lives in
`app/documentation/[slug]/` with article content in
`components/documentation/pages/` and the registry in
`lib/content/docs.ts`. Documentation pages are statically generated routes.
