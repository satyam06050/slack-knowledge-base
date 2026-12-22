export const categories = [
  { id: 'getting-started', label: 'Getting Started', icon: '✳', articles: [ ['what-is-slack','What is Slack?'], ['create-an-account','Create an account'], ['join-a-workspace','Join a workspace'], ['markdown-preview','Markdown preview (sample)'] ] },
  { id: 'workspace', label: 'Workspace Management', icon: '▦', articles: [ ['workspace-overview','Workspace overview'], ['manage-profile','Manage your profile'], ['notifications-preferences','Notifications and preferences'] ] },
  { id: 'channels', label: 'Channels', icon: '＃', articles: [ ['create-a-channel','Create a channel'], ['join-a-channel','Join a channel'], ['public-vs-private','Public vs. private channels'], ['channel-settings','Manage channel settings'] ] },
  { id: 'messaging', label: 'Messaging', icon: '▤', articles: [ ['send-a-message','Send a message'], ['direct-messages','Direct messages'], ['threads-replies','Threads and replies'], ['mentions-reactions','Mentions and reactions'] ] },
  { id: 'collaboration', label: 'Collaboration', icon: '◇', articles: [ ['huddles','Huddles'], ['canvas','Canvas'], ['share-files','Share files'] ] },
  { id: 'integrations', label: 'Integrations', icon: '⊞', articles: [ ['browse-apps','Browse apps'], ['connect-an-app','Connect an app'], ['manage-connected-apps','Manage connected apps'] ] },
  { id: 'administration', label: 'Administration', icon: '⚙', articles: [ ['manage-members','Manage members'], ['roles-permissions','Roles and permissions'], ['security-settings','Security settings'] ] },
  { id: 'troubleshooting', label: 'Troubleshooting', icon: '⌁', articles: [ ['login-problems','Login problems'], ['notification-problems','Notification problems'], ['common-issues','Common issues'] ] },
  { id: 'faqs', label: 'FAQs', icon: '?', articles: [] },
];

const descriptions = {
  'what-is-slack': 'A starting point for understanding the Slack workspace and its core concepts.',
  'create-an-account': 'A place for the account setup guide.',
  'join-a-workspace': 'A place for the workspace invitation guide.',
  'create-a-channel': 'A place for the channel creation guide.',
  'send-a-message': 'A place for the messaging guide.',
};

export const articles = categories.flatMap(category => category.articles.map(([slug, title]) => ({
  slug, title, category: category.label, categoryId: category.id,
  path: `/src/docs/${category.id}/${slug}.md`,
  description: descriptions[slug] ?? `Add your Markdown documentation for ${title.toLowerCase()} here.`,
  related: [],
})));

export const articleBySlug = Object.fromEntries(articles.map(article => [article.slug, article]));
export const docs = import.meta.glob('../docs/**/*.md', { eager: true, query: '?raw', import: 'default' });
