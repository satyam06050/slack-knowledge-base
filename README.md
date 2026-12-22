# Slack Docs

A responsive, static documentation portal concept for Slack. The project uses HTML and CSS only, as required. It is independent and is not affiliated with or endorsed by Slack Technologies.

## Open locally

Open `index.html` directly in a browser. The site does not need Node.js, npm, a package manager, a framework, or a build tool. Article and collection links use URL fragments, so selecting one changes the visible section without loading another document. Native `<details>` elements expand and collapse the sidebar groups.

## HTML/CSS-only limitations

HTML and CSS cannot search article metadata or Markdown text, parse Markdown/frontmatter, calculate reading time, generate a table of contents, or save feedback. Search is omitted because HTML/CSS alone cannot provide working client-side search. Feedback controls are visibly disabled. The table of contents explains that it is not generated per article. Reading time is a manually entered estimate.

The starter guides contain practical, task-oriented content. The Getting Started with Slack guide includes the user-provided overview, setup steps, workspace joining, interface tour, tips, troubleshooting, and FAQs. Other guides summarize core tasks and include official Slack source links for current interface labels and plan-specific details. Markdown files and a CSV registry are provided as authoring references, but the browser does not load either file. Markdown must be converted to HTML manually before it can be displayed. Adding an entry to the CSV alone does not automatically create a page or add navigation links.

## Add an article

1. Copy `docs/ARTICLE_TEMPLATE.md` to the appropriate category folder, for example `docs/channels/create-a-channel.md`, then add the Markdown and frontmatter.
2. Add the article’s category, title, slug, Markdown path, description, and optional related slugs to `docs/articles.csv`.
3. In `index.html`, add the article link to both the desktop sidebar and the mobile navigation’s matching category. Add it to that collection’s list and create an article section whose `id` is `article-<slug>` (for example `article-create-a-channel`).
4. Convert the Markdown body to semantic HTML manually and place it inside that article section. Add heading IDs and corresponding links in the right-rail contents list if you add headings. The article styles in `styles.css` can be reused for headings, paragraphs, lists, links, blockquotes, tables, and code.
5. Update the neighboring previous/next links and related links when appropriate.

The provided routes contain guide content for all initial articles. Edit the matching article section rather than creating another route with the same ID.

## Images

Place image files in `assets/images/` and reference them from article HTML with useful alt text:

```html
<img src="assets/images/example.png" alt="Describe the image for readers who cannot see it">
```

## Deploy

This is a static site. For GitHub Pages, publish the repository root from the `main` branch in **Settings → Pages → Deploy from a branch**. A static host such as Vercel can serve `index.html` and `styles.css` from the repository root without a build command.

## Files

- `index.html` contains the page shell, article links, category views, and empty article sections.
- `styles.css` contains the responsive layout, theme, and fragment-based active states.
- `docs/articles.csv` is the central human-maintained article manifest.
- `docs/ARTICLE_TEMPLATE.md` is a frontmatter and Markdown starting point.
- `assets/images/` is the location for images used in article HTML.
## Blogs

The HTML/CSS blog section lives in `blogs/index.html` and `blogs/meet-slack-canvas.html`. Open `blogs/index.html` directly to view the blog homepage, or serve the repository root with a local static file server to use the `/blogs/` route. The article uses verified Slack CDN images and links to Slack’s official YouTube video. The linked video avoids YouTube Error 153 when the page is opened from a local file, which does not provide a normal HTTP Referer. The CDN images are referenced remotely because the local shell could not resolve the CDN host for downloading them.