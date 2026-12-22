import { icon } from './icons.js';

export function ArticleNavigation(previous, next) {
  return `<nav class="article-pagination" aria-label="Article navigation">${previous ? `<a class="pagination-card previous" href="#/article/${previous.slug}"><span class="pagination-label">← Previous article</span><strong>${previous.title}</strong></a>` : '<span></span>'}${next ? `<a class="pagination-card next" href="#/article/${next.slug}"><span class="pagination-label">Next article →</span><strong>${next.title}</strong>${icon('arrow',16)}</a>` : '<span></span>'}</nav>`;
}
