import { marked } from 'marked';
import { ArticleNavigation } from './ArticleNavigation.js';

const slugify = text => text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
marked.setOptions({ gfm: true, breaks: false });

export function parseArticle(raw, fallback) {
  if (!raw) return { ...fallback, body: '', headings: [] };
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/);
  const meta = {};
  if (match) for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([\w-]+):\s*(.*)$/);
    if (pair) meta[pair[1]] = pair[2].replace(/^['"]|['"]$/g, '');
  }
  const body = match ? raw.slice(match[0].length) : raw;
  const headings = [...body.matchAll(/^(#{1,4})\s+(.+)$/gm)].map(m => ({ level: m[1].length, text: m[2].replace(/[`*_]/g, ''), id: slugify(m[2].replace(/[`*_]/g, '')) }));
  const renderer = new marked.Renderer();
  renderer.heading = ({ text, depth }) => `<h${depth} id="${slugify(text)}">${text}</h${depth}>`;
  return { ...fallback, ...meta, body: marked.parse(body, { renderer }), headings };
}

export function ArticleView(article, parsed, previous, next) {
  const updated = parsed.lastUpdated ? new Date(parsed.lastUpdated + 'T00:00:00').toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Awaiting content';
  if (!parsed.body) return `<div class="breadcrumbs"><a href="#/">Documentation</a><span>/</span><a href="#/category/${article.categoryId}">${article.category}</a><span>/</span><span>${article.title}</span></div><article class="article-content"><div class="article-eyebrow">${article.category}</div><h1>${article.title}</h1><p class="article-summary">${article.description}</p><div class="article-meta"><span>Last updated ${updated}</span><span class="meta-separator">·</span><span>Reading time —</span></div><div class="article-placeholder"><div class="placeholder-icon">✦</div><h2>Article coming soon</h2><p>This page is ready for its Markdown content. Add <code>${article.path.replace('/src/docs/','src/docs/')}</code> to bring this guide to life.</p><p class="placeholder-help">The article title, description, category, and URL already come from the registry.</p></div>${ArticleNavigation(previous, next)}</article>`;
  const readingMinutes = Math.max(1, Math.ceil(parsed.body.replace(/<[^>]+>/g, '').split(/\s+/).length / 220));
  const isSample = parsed.slug === 'markdown-preview';
  return `<div class="breadcrumbs"><a href="#/">Documentation</a><span>/</span><a href="#/category/${article.categoryId}">${article.category}</a><span>/</span><span>${parsed.title}</span></div><article class="article-content"><div class="article-eyebrow">${parsed.category}${isSample ? ' · SAMPLE' : ''}</div><h1>${parsed.title}</h1><p class="article-summary">${parsed.description || article.description}</p><div class="article-meta"><span>Last updated ${updated}</span><span class="meta-separator">·</span><span>${readingMinutes} min read</span></div><div class="markdown-body">${parsed.body}</div><div class="feedback" aria-live="polite"><span>Was this article helpful?</span><button data-feedback="yes">Yes</button><button data-feedback="no">No</button><span class="feedback-thanks" hidden>Thanks for your feedback.</span></div>${ArticleNavigation(previous, next)}</article>`;
}
