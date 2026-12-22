import './styles.css';
import { Header } from './components/Header.js';
import { Sidebar } from './components/Sidebar.js';
import { TableOfContents } from './components/TableOfContents.js';
import { ArticleView, parseArticle } from './components/ArticleView.js';
import { categories, articles, articleBySlug, docs } from './data/articles.js';

const app = document.querySelector('#app');
let currentHeadings = [];
let searchIndex = [];
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

app.innerHTML = `${Header()}<div class="site-layout">${Sidebar()}<main class="main-column" id="main-content" tabindex="-1"></main><aside class="right-rail"><section class="rail-section"><div class="rail-heading"><span>ON THIS PAGE</span><span class="rail-line"></span></div><div id="toc-content"></div></section><section class="rail-section related-section"><div class="rail-heading"><span>RELATED ARTICLES</span><span class="rail-line"></span></div><div id="related-content"></div></section><a class="help-card" href="https://slack.com/help" target="_blank" rel="noreferrer"><span class="help-icon">?</span><strong>Still need help?</strong><span>Visit the official Slack Help Center</span><span class="help-link">Go to Help Center ↗</span></a></aside></div><footer class="site-footer"><span>Independent learning project. Not affiliated with or endorsed by Slack Technologies.</span><a href="https://slack.com/help" target="_blank" rel="noreferrer">Official Slack Help Center ↗</a></footer><div class="drawer-scrim" hidden></div>`;
const main = document.querySelector('#main-content');
const toc = document.querySelector('#toc-content');

function homePage() {
  const groups = categories.filter(c => c.id !== 'faqs');
  return `<section class="home-page"><div class="home-kicker"><span class="kicker-line"></span> YOUR WORKSPACE COMPANION</div><h1>Slack<br><em>Documentation</em></h1><p class="home-intro">Everything you need to know to make work life simpler, more pleasant, and more productive.</p><label class="home-search-prompt" for="doc-search"><span>⌕</span> Search a topic, feature, or question...<kbd>Ctrl K</kbd></label><div class="home-section-heading"><div><span class="section-overline">EXPLORE THE LIBRARY</span><h2>Browse by topic</h2></div><span class="topic-count">${categories.length} collections</span></div><div class="category-grid">${groups.map((category, index) => `<a href="#/category/${category.id}" class="topic-card"><div class="topic-card-top"><span class="topic-icon">${category.icon}</span><span class="topic-number">0${index + 1}</span></div><h3>${category.label}</h3><p>${category.articles.length} guides to help you find your way.</p><span class="topic-arrow">Explore collection →</span></a>`).join('')}</div><div class="home-bottom"><section class="popular-section"><div class="section-overline">A GOOD PLACE TO BEGIN</div><h2>Popular articles</h2><div class="popular-list">${[['what-is-slack','What is Slack?','Getting Started'],['create-a-channel','Create a channel','Channels'],['send-a-message','Send a message','Messaging']].map(([slug,title,category]) => `<a href="#/article/${slug}"><span><small>${category}</small><strong>${title}</strong></span><span>↗</span></a>`).join('')}</div></section><aside class="official-note"><span class="official-mark">↗</span><div><strong>Looking for official support?</strong><p>Visit the Slack Help Center for product support and answers from Slack.</p><a href="https://slack.com/help" target="_blank" rel="noreferrer">Go to Slack Help Center ↗</a></div></aside></div></section>`;
}

function categoryPage(categoryId) {
  const category = categories.find(item => item.id === categoryId);
  if (!category) return homePage();
  return `<div class="breadcrumbs"><a href="#/">Documentation</a><span>/</span><span>${category.label}</span></div><section class="category-page"><div class="article-eyebrow">DOCUMENTATION COLLECTION</div><h1>${category.label}</h1><p class="article-summary">Browse guides and resources in ${category.label.toLowerCase()}.</p>${category.articles.length ? `<div class="collection-list">${category.articles.map(([slug,title]) => { const article = articleBySlug[slug]; return `<a href="#/article/${slug}" class="collection-link"><span><strong>${title}</strong><small>${article.description}</small></span><span>↗</span></a>`; }).join('')}</div>` : `<div class="article-placeholder"><div class="placeholder-icon">✦</div><h2>This collection is ready for your articles</h2><p>Add Markdown files and registry entries to build out this section.</p></div>`}</section>`;
}

function render() {
  const route = location.hash.replace(/^#\/?/, '');
  currentHeadings = [];
  let activeSlug = '';
  if (!route) main.innerHTML = homePage();
  else if (route.startsWith('article/')) {
    activeSlug = decodeURIComponent(route.slice(8));
    const article = articleBySlug[activeSlug];
    if (!article) { main.innerHTML = `<div class="not-found"><span>404</span><h1>We couldn't find that page</h1><p>Try searching for the topic or browse the documentation.</p><a href="#/">Back to documentation →</a></div>`; }
    else {
      const raw = Object.entries(docs).find(([path]) => path.endsWith(`/${activeSlug}.md`))?.[1];
      const parsed = parseArticle(raw, article);
      currentHeadings = parsed.headings;
      const ordered = articles;
      const index = ordered.indexOf(article);
      main.innerHTML = ArticleView(article, parsed, ordered[index - 1], ordered[index + 1]);
      document.title = `${parsed.title} — Slack Docs`;
      const related = article.related?.map(slug => articleBySlug[slug]).filter(Boolean) ?? [];
      document.querySelector('#related-content').innerHTML = related.length ? related.map(item => `<a class="related-link" href="#/article/${item.slug}">${item.title} <span>↗</span></a>`).join('') : `<p class="related-empty">Related guides will appear here.</p>`;
    }
  } else if (route.startsWith('category/')) main.innerHTML = categoryPage(route.slice(9));
  else main.innerHTML = homePage();

  document.title = activeSlug && articleBySlug[activeSlug] ? `${articleBySlug[activeSlug].title} — Slack Docs` : 'Slack Docs — Product Documentation';
  toc.innerHTML = TableOfContents(currentHeadings);
  document.querySelectorAll('.article-link').forEach(link => { const active = link.dataset.article === activeSlug; link.classList.toggle('active', active); if (active) link.closest('.nav-group').classList.add('is-active'); });
  const activeArticle = articleBySlug[activeSlug];
  if (activeArticle) {
    const group = document.querySelector(`[data-category="${activeArticle.categoryId}"]`);
    const button = group?.querySelector('.category-button');
    button?.setAttribute('aria-expanded', 'true');
    group?.querySelector('.category-items')?.classList.remove('collapsed');
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  closeDrawer();
  observeHeadings();
}

function observeHeadings() {
  if (!currentHeadings.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (visible) document.querySelectorAll('.toc-link').forEach(link => link.classList.toggle('current', link.dataset.toc === visible.target.id));
  }, { rootMargin: '-100px 0px -70% 0px' });
  currentHeadings.forEach(heading => { const element = document.getElementById(heading.id); if (element) observer.observe(element); });
}

function closeDrawer() { document.querySelector('.sidebar').classList.remove('drawer-open'); document.querySelector('.drawer-scrim').hidden = true; document.querySelector('.mobile-menu').setAttribute('aria-expanded','false'); }
function openDrawer() { document.querySelector('.sidebar').classList.add('drawer-open'); document.querySelector('.drawer-scrim').hidden = false; document.querySelector('.mobile-menu').setAttribute('aria-expanded','true'); }

document.addEventListener('click', event => {
  const categoryButton = event.target.closest('.category-button');
  if (categoryButton) { const section = categoryButton.closest('.nav-group'); const items = section.querySelector('.category-items'); const expanded = categoryButton.getAttribute('aria-expanded') === 'true'; categoryButton.setAttribute('aria-expanded', String(!expanded)); items.classList.toggle('collapsed', expanded); }
  if (event.target.closest('.mobile-menu')) openDrawer();
  if (event.target.closest('.mobile-close') || event.target.classList.contains('drawer-scrim')) closeDrawer();
  const feedback = event.target.closest('[data-feedback]');
  if (feedback) { document.querySelectorAll('[data-feedback]').forEach(button => button.disabled = true); document.querySelector('.feedback-thanks').hidden = false; }
  if (event.target.closest('.toc-link')) { const link = event.target.closest('.toc-link'); const target = document.getElementById(link.dataset.toc); if (target) { event.preventDefault(); target.scrollIntoView({ behavior:'smooth', block:'start' }); history.replaceState(null, '', `#${link.dataset.toc}`); } }
});
document.querySelector('.drawer-scrim').addEventListener('click', closeDrawer);
window.addEventListener('hashchange', render);
document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); document.querySelector('#doc-search').focus(); } if (event.key === 'Escape') { document.querySelector('#doc-search').blur(); document.querySelector('#search-results').hidden = true; closeDrawer(); } });

const searchInput = document.querySelector('#doc-search');
const resultPanel = document.querySelector('#search-results');
let resultItems = [];
let selectedResult = -1;

function makeSearchIndex() {
  searchIndex = articles.map(article => {
    const raw = Object.entries(docs).find(([path]) => path.endsWith(`/${article.slug}.md`))?.[1] ?? '';
    const parsed = parseArticle(raw, article);
    const text = parsed.body.replace(/<[^>]+>/g, ' ');
    return { ...article, content: text, searchText: `${article.title} ${article.description} ${article.category} ${text}`.toLowerCase() };
  });
}
function showSearch() {
  const query = searchInput.value.trim().toLowerCase();
  selectedResult = -1;
  if (!query) { resultPanel.hidden = true; searchInput.setAttribute('aria-expanded','false'); return; }
  resultItems = searchIndex.filter(article => article.searchText.includes(query)).slice(0, 8);
  resultPanel.innerHTML = resultItems.length ? resultItems.map((article,index) => `<a role="option" aria-selected="false" class="search-result" href="#/article/${article.slug}" data-result="${index}"><span class="result-icon">${article.categoryId === 'channels' ? '＃' : article.categoryId === 'messaging' ? '▤' : '✳'}</span><span class="result-copy"><strong>${safe(article.title)}</strong><small>${safe(article.category)} · ${safe(article.description)}</small></span><span class="result-enter">↵</span></a>`).join('') : `<div class="search-no-results"><strong>No results for “${safe(query)}”</strong><span>Try a different topic or keyword.</span></div>`;
  resultPanel.hidden = false; searchInput.setAttribute('aria-expanded','true');
}
searchInput.addEventListener('input', showSearch);
searchInput.addEventListener('keydown', event => {
  if (resultPanel.hidden) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const delta = event.key === 'ArrowDown' ? 1 : -1; selectedResult = (selectedResult + delta + resultItems.length) % resultItems.length; resultPanel.querySelectorAll('.search-result').forEach((item,index) => { item.classList.toggle('selected', index === selectedResult); item.setAttribute('aria-selected', String(index === selectedResult)); }); }
  if (event.key === 'Enter' && selectedResult >= 0) location.hash = `/article/${resultItems[selectedResult].slug}`;
});
document.addEventListener('click', event => { if (!event.target.closest('.header-search')) { resultPanel.hidden = true; searchInput.setAttribute('aria-expanded','false'); } });
makeSearchIndex();
render();
