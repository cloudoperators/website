// SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Cloudoperators contributors
// SPDX-License-Identifier: Apache-2.0

import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const organizationName = 'cloudoperators';
const projectName = 'website';

const config: Config = {
  title: 'Cloudoperators',
  tagline: 'An extensible and customizable set of tools & processes for operating Kubernetes based cloud native infrastructure',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here.
  url: `https://${organizationName}.github.io`,
  // Set the /<baseUrl>/ pathname under which your site is served.
  // For GitHub pages deployment, it is often '/<projectName>/'.
  baseUrl: `/${projectName}/`,

  // GitHub pages deployment config.
  organizationName, // GitHub org/user name.
  projectName, // Repo name.
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // Mermaid diagram support in Markdown code blocks.
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `https://github.com/${organizationName}/${projectName}/tree/main/`,
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'Cloudoperators Blog',
          blogDescription: 'News, deep dives and updates from the Cloudoperators community',
          postsPerPage: 10,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All our posts',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'Cloudoperators Blog',
            description: 'News, deep dives and updates from the Cloudoperators community',
            copyright: `Copyright © ${new Date().getFullYear()} SAP SE or an SAP affiliate company and Cloudoperators contributors.`,
          },
          editUrl: `https://github.com/${organizationName}/${projectName}/tree/main/`,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Offline/local full-text search (no Algolia account required).
      // https://github.com/easyops-cn/docusaurus-search-local
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: true,
        indexDocs: true,
        indexPages: true,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  plugins: [
    [
      // Optimized, responsive, lazy-loaded images via <Ideal> / markdown.
      '@docusaurus/plugin-ideal-image',
      {
        quality: 85,
        max: 1030,
        min: 640,
        steps: 2,
        disableInDev: false,
      },
    ],
    [
      // Progressive Web App: installable + offline support.
      '@docusaurus/plugin-pwa',
      {
        debug: false,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/website/img/logo.svg',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/website/manifest.json',
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: '#009de0',
          },
        ],
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card.
    image: 'img/docusaurus-social-card.jpg',
    metadata: [
      { name: 'keywords', content: 'cloud, operators, kubernetes, sap, open source, observability' },
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'welcome',
      content:
        '⭐️ If you like Cloudoperators, give it a star on <a target="_blank" rel="noopener noreferrer" href="https://github.com/cloudoperators">GitHub</a>!',
      backgroundColor: '#009de0',
      textColor: '#ffffff',
      isCloseable: true,
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'Cloudoperators',
      hideOnScroll: true,
      logo: {
        alt: 'Cloudoperators Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          type: 'docsVersionDropdown',
          position: 'right',
        },
        {
          href: `https://github.com/${organizationName}`,
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub organization',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Introduction', to: '/docs/intro' },
            { label: 'Getting Started', to: '/docs/category/getting-started' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub Discussions', href: `https://github.com/${organizationName}/${projectName}/discussions` },
            { label: 'Issues', href: `https://github.com/${organizationName}/${projectName}/issues` },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'GitHub', href: `https://github.com/${organizationName}` },
            { label: 'SAP Open Source', href: 'https://sap.github.io/' },
          ],
        },
      ],
      // The copyright slot renders raw HTML. We use it to carry the mandatory
      // funding / governance notice (EU NextGenerationEU funding, Linux
      // Foundation Europe, NeoNephos) reproduced from cobaltcore.dev, plus the
      // standard copyright line.
      copyright: `
        <div class="funding-footer">
          <div class="funding-notice">
            <div class="funding-image">
              <img src="${`/${projectName}`}/img/logos/BMWK-EU.png" alt="EU and German government funding logos" />
            </div>
            <div class="funding-text">
              <p><strong>Funded by the European Union – NextGenerationEU.</strong></p>
              <p>The views and opinions expressed are solely those of the author(s) and do not necessarily reflect the views of the European Union or the European Commission. Neither the European Union nor the European Commission can be held responsible for them.</p>
              <div class="funding-copyright">
                <p><strong>Copyright © Linux Foundation Europe.</strong></p>
                Cloudoperators is a project of Linux Foundation Europe. For applicable policies including privacy policy, terms of use and trademark usage guidelines, please see <a href="https://linuxfoundation.eu">https://linuxfoundation.eu</a>. Linux is a registered trademark of Linus Torvalds.
              </div>
            </div>
            <div class="funding-divider"></div>
            <div class="neonephos-logo">
              <a href="https://neonephos.org" target="_blank" rel="noopener noreferrer" aria-label="NeoNephos">
                <img src="${`/${projectName}`}/img/logos/neonephos_logo_white.svg" alt="NeoNephos" />
              </a>
            </div>
          </div>
        </div>
      `,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'go', 'docker', 'hcl'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
