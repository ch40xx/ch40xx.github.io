# Personal Site and Blog

### Next.js, MDX

This is a minimal, fast, and secure personal blog built from scratch using **Next.js App Router**, **Tailwind CSS**, and **MDX**. The project is structured for long-term extensibility and serves as my professional portfolio project.

---

## Features

- Built with **Next.js App Router**
- Styled with **Tailwind CSS** and **CSS Modules**
- Blog content written in **Markdown/MDX**
- Supports **custom React components** in blog posts
- **Light and dark mode**, following the system setting
- Optimized performance with static rendering
- Table of contents on longer posts
- MVP architecture with future CMS or dynamic post creation planned

---

## Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS + CSS Modules
- **Markdown:** @mdx-js/mdx + gray-matter
- **Hosting:** Vercel / any static host (not committed)

---

## Project Structure

<pre>
src/
├── app/
│ ├── layout.tsx # App shell
│ ├── page.tsx # Home page
│ ├── not-found.tsx # Page not found
│ ├── about/
│ ├── projects/
│ ├── posts/ # All posts
│ └── posts/[slug]/ # Dynamic blog post route
├── components/site/ # Page shell, guitar tab, project data, styles
├── lib/ # Post loader, table of contents
public/ # Static assets
content/posts/ # Markdown or MDX blog posts
</pre>

---

# INSTALLATION & USAGE

1. **Clone the repo**
   ```bash
   git clone https://github.com/yourusername/blog-project.git
   cd blog-project
   ```
2. **Install Dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```
3. **Run Locally**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

## ✍️ Writing Posts

Add .mdx files in content/posts/ like this:

```markdown
    ---
    title: "My First Blog Post"
    date: "2025-05-18"
    desc: "A brief description shown on the homepage"
    ---

    # Welcome to My Blog

    This is my first post. Here's a <strong>custom component</strong>:

    <MyComponent />
```

## 🧠 Future Plans

- [ ] Display **author info**, **tags**, and **estimated read time**
- [ ] Optional **CMS integration** for post creation (e.g., Sanity, Contentlayer)
- [ ] Add **pagination** or **infinite scroll** for long post lists
- [ ] Improve **keyboard navigation** and overall **accessibility (a11y)**

---

MIT License © 2025 ch40xx (https://ch40xx.github.com)
