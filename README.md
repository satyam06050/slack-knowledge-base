# Slack Docs

A responsive, client-side documentation portal built with Vite, vanilla JavaScript, and Marked. It is an independent learning project and is not affiliated with or endorsed by Slack Technologies.

The interface is ready for your documentation. Most registered pages show a friendly placeholder until their Markdown files are added. The short **Markdown preview (sample)** page demonstrates supported formatting and is clearly labelled so it is easy to replace or remove.

## Run locally

You need Node.js 20 or newer and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Use `npm run build` to create a production build in `dist/`, or `npm run preview` to preview that build locally.

## Add an article

1. Create a Markdown file under `src/docs/`, in the folder for its category. For example: `src/docs/channels/create-a-channel.md`.
2. Add an entry for it to the matching category in `src/data/articles.js`. The category tuple supplies its URL slug and sidebar label. Add a matching description in the `descriptions` object when you want a concise summary in search and article placeholders.
3. Use a slug that matches the filename. The registry entry defines the article route, category, title, and file path; the Markdown frontmatter can provide the displayed metadata:

   ```md
   ---
   title: Create a channel
   description: A short summary for the article page and search.
   category: Channels
   slug: create-a-channel
   lastUpdated: 2026-12-22
   ---

   # Create a channel

   Add your article content here.
   ```

The frontmatter fields are optional. The registry title and description are used as fallbacks. The site discovers Markdown files in `src/docs/` at build time; a file is searchable only when it has a registry entry. Articles without a file stay in the navigation and show a placeholder. Category cards and navigation groups are generated from the category registry.

Markdown headings, links, lists, blockquotes, tables, inline and fenced code, and images are supported. Use normal Markdown image syntax and descriptive alt text, for example:

```md
![A descriptive caption for the illustration](assets/images/example.png)
```

Put image files in `public/assets/images/`. Files inside `public/` are copied to the site root during build, so reference them from Markdown as `assets/images/filename.png`.

## Deploy

### GitHub Pages

The included `.github/workflows/deploy.yml` builds and publishes the site when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The relative Vite base path supports both this project site and a Vercel root deployment.

### Vercel

Import the repository into Vercel. It detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory. No server or environment variables are required.

## Project map

```text
src/
  components/    Header, sidebar, article view, table of contents, navigation, icons
  data/          Category and article registry plus Markdown discovery
  docs/          Markdown article content, grouped by category
  main.js        Routing and interactive behavior
  styles.css     Design system and responsive layouts
public/
  assets/images/ Images referenced by Markdown files
```

Search covers registered titles, summaries, categories, and any available Markdown text. `Ctrl+K` or `Cmd+K` focuses search; arrow keys and Enter move through and open results. All navigation is client-side, and official Slack Help Center links open Slack's public support site.
