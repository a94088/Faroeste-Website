
 // @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Faroeste',
  tagline: 'A tua música. A tua biblioteca.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://a94088.github.io',
  baseUrl: '/Faroeste-Website/',

  organizationName: 'a94088',
  projectName: 'Faroeste-Website',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt',
    locales: ['pt'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Faroeste',
      logo: {
        alt: 'Faroeste Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentação',
        },
        {
          to: '/sobre',
          label: 'Sobre',
          position: 'left',
        },
        {
          href: 'https://github.com/a94088/Faroeste-Website',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Projeto',
          items: [
            {
              label: 'Sobre',
              to: '/sobre',
            },
            {
              label: 'Documentação',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Comunidade',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/a94088/Faroeste-Website',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Faroeste. Desenvolvido com Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
