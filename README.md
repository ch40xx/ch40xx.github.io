# ch40x

Source of my personal site and blog: https://ch40xxblog.vercel.app

It has a homepage laid out like guitar tab, where each number is what there is to read from that month, plus a projects page, an about page and the posts.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS and CSS Modules. Posts are MDX, with KaTeX for math. Vercel deploys `main`.

## Run it

You need Node.js 20.9 or newer and pnpm.

```bash
git clone https://github.com/ch40xx/ch40xx.github.io.git
cd ch40xx.github.io
pnpm install
pnpm dev
```

It runs at http://localhost:3000. `pnpm build` makes the production build, `pnpm start` serves it and `pnpm lint` runs ESLint.

## Add a post

Create `content/posts/my-post.mdx`. The file name becomes the address: `/posts/my-post`.

```mdx
---
title: "My post"
date: "2026-01-31"
desc: "One line, used as the page description."
quote: "Optional line shown above the text."
---

Text goes here, with inline math like $x^2$.
```

- Keep the quotes around the date.
- A post with nothing below the front matter is listed as "not written yet".
- Posts are MDX, so a literal `{` or `<` in the text needs a backslash before it. Tables have to be written as HTML.
- A post with four or more headings gets a table of contents.
- On the homepage a new post goes on the "Models" string. To put it on another one, add its file name to `POST_STRING` in `src/components/site/data.ts`. The projects are listed in the same file.

## Where things are

- `content/posts/`: the posts
- `src/app/`: the pages
- `src/components/site/`: header, footer, logo, guitar tab, project data and styles
- `src/lib/`: reading posts and collecting their headings
- `design/logos/`: logo files
- `index.html`: sends visitors from ch40xx.github.io to the site

## License

MIT License © 2025 ch40xx
