export function TableOfContents(headings = []) {
  if (!headings.length) return `<div class="toc-empty">Headings will appear here when an article is added.</div>`;
  return `<nav class="toc-list" aria-label="On this page">${headings.map((heading, index) => `<a href="#${heading.id}" class="toc-link ${heading.level > 2 ? 'toc-nested' : ''} ${index === 0 ? 'current' : ''}" data-toc="${heading.id}">${heading.text}</a>`).join('')}</nav>`;
}
