// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const organizationName = "tatrabanka";
const projectName = "tatrapayplus-docs";

/**
 * Controls url/baseUrl for different hosting targets:
 * - local (default): sdk.tatrabanka.sk at / — for `npm start` and production cutover
 * - github-preview: tatrabanka.github.io/tatrapayplus-docs/ — GitHub Pages without custom domain
 * - production: same as local; set in deploy.yml after sdk.tatrabanka.sk cutover
 */
const pagesMode = process.env.DOCS_PAGES_MODE || "local";
const siteUrls = {
  local: {
    url: "https://sdk.tatrabanka.sk",
    baseUrl: "/",
  },
  "github-preview": {
    url: `https://${organizationName}.github.io`,
    baseUrl: `/${projectName}/`,
  },
  production: {
    url: "https://sdk.tatrabanka.sk",
    baseUrl: "/",
  },
};
const { url, baseUrl } = siteUrls[pagesMode] ?? siteUrls.local;

/** @type {import('@docusaurus/types').Config} */
const config = {
  // noIndex: true,
  title: "tatrapay+ payment gateway",
  tagline: "Create the future of banking with us.",
  favicon: "img/favicon.ico",

  url,
  baseUrl,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName,
  projectName,
  deploymentBranch: "main",
  trailingSlash: false,

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en", "sk"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          docItemComponent: "@theme/ApiItem",
          editUrl:
            "https://github.com/tatrabanka/tatrapayplus-docs/blob/main/",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
        sitemap: {
          lastmod: "date",
          changefreq: "weekly",
          priority: 0.5,
          ignorePatterns: ["/tags/**"],
          filename: "sitemap.xml",
          createSitemapItems: async (params) => {
            const { defaultCreateSitemapItems, ...rest } = params;
            const items = await defaultCreateSitemapItems(rest);
            return items.filter((item) => !item.url.includes("/page/"));
          },
        },
      }),
    ],
  ],
  plugins: [
    [
      "docusaurus-plugin-openapi-docs",
      /** @type {import('docusaurus-plugin-openapi-docs').OpenApiPlugin} */
      ({
        id: "api", // plugin id
        docsPluginId: "classic",
        config: {
          api: {
            specPath: "./tatrapayplus_api_sandbox_final.json",
            outputDir: "docs/api",
            sidebarOptions: {
              groupPathsBy: "tag",
            },
          },
        },
      }),
    ],
  ],
  themes: ["docusaurus-theme-openapi-docs"],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      navbar: {
        title: "tatrapay+",
        logo: {
          alt: "tatrapay+ Logo",
          src: "img/logo-tatra-banka.png",
          srcDark: "img/logo-tatra-banka-dark.png",
        },
        items: [
          {
            type: "dropdown",
            label: "SDK",
            position: "left",
            items: [
              {
                label: "Node.js",
                href: "/docs/libraries/node/v1/",
              },
              {
                label: "Python",
                href: "/docs/libraries/python/v1/",
              },
              {
                label: "PHP",
                href: "/docs/libraries/php/v2/",
              },
            ],
          },
          {
            href: "/docs/api/tatrapayplus-api/",
            label: "API Reference",
          },
          {
            type: "localeDropdown",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Docs",
            items: [
              {
                label: "Guides",
                to: "/docs/libraries/node/v1",
              },
              {
                label: "API Reference",
                to: "/docs/api/tatrapayplus-api",
              },
            ],
          },
          {
            title: "More",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/tatrabanka/tatrapayplus-node",
              },
              {
                label: "Developer Portal",
                href: "https://developer.tatrabanka.sk/pages/devportal/sk/#/",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Tatra banka.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['php'],
      },
      algolia: {
        appId: "B6QCVQHQ3K",
        apiKey: "1720d9324957e8a6622cda395b772093",
        indexName: "smartbase-skio",
      },
      languageTabs: [
        {
          highlight: "javascript",
          language: "javascript",
          logoClass: "javascript",
          variant: "SDK",
          variants: ["SDK"],
        },
        {
          highlight: "python",
          language: "python",
          logoClass: "python",
        },
        {
          highlight: "php",
          language: "php",
          logoClass: "php",
        },
      ],
    }),
};

export default config;
