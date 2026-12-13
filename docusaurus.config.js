const config = {
  title: 'PRBW Rulebook',
  tagline: 'The official rulebook',
  favicon: 'img/prbw-icon.png',
  url: 'https://prbwdocs.com',
  baseUrl: '/',
  organizationName: 'prbw',
  projectName: 'rulebook',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', {
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js', showLastUpdateTime: false },
      blog: false,
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  themeConfig: {
    image: 'img/prbw-social-card.svg',
    navbar: {
      title: 'PRBW / RULEBOOK',
      logo: { alt: 'PRBW logo', src: 'img/prbw-icon.png' },
      items: [
        { type: 'docSidebar', sidebarId: 'rules', label: 'Browse rules', position: 'right' },
        { href: 'https://prbwdocs.gitbook.io/prbw-docs', label: 'Legacy docs', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [{ title: 'Documentation', items: [{ label: 'Start here', to: '/' }, { label: 'SS regulations', to: '/ss-regulation' }] }],
      copyright: `Copyright © ${new Date().getFullYear()} PRBW. Built with Docusaurus.`,
    },
    prism: { theme: require('prism-react-renderer').themes.github, darkTheme: require('prism-react-renderer').themes.dracula },
  },
};

module.exports = config;
