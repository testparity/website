import { defineConfig } from 'vitepress'
import { resolve } from 'path'

const websiteRoot = resolve(__dirname, '..')
const privateDocRoute = /^\/(?:CLAUDE|README)(?:\.html)?(?:$|[?#])/

export default defineConfig({
  title: 'Parity',
  description: 'Parity checks that each source file is covered by its own test, not just by the suite. Works with PHP, JavaScript, TypeScript, and Rust coverage reports.',
  cleanUrls: true,
  sitemap: {
    hostname: 'https://testparity.com',
    transformItems: items => items.filter(item => !item.url.endsWith('specs/README')),
  },
  transformPageData(page) {
    if (page.description || page.relativePath === 'index.md') return
    const [, folder = ''] = page.relativePath.split('/')
    const topic = folder.replace(/^\d+-/, '').replace(/-/g, ' ')
    const description = page.relativePath.startsWith('specs/') && !folder.endsWith('.md')
      ? `${page.title} for the Parity ${topic} specification. Review the expected behavior of the coverage CLI.`
      : `${page.title} in Parity, the CLI that checks how much of each source file its own tests cover.`
    return { description }
  },
  transformHead({ pageData, description }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex' }]]
    const path = pageData.relativePath.replace('specs/README.md', 'specs/index.md').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = new URL(path, 'https://testparity.com/').href
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: path ? pageData.title + ' | Parity' : 'Parity: know which test covers which file' }],
      ['meta', { property: 'og:description', content: description }],
    ]
  },
  srcExclude: ['README.md', 'CLAUDE.md', 'LICENSE', '.claude/**', 'variants/**'],

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/brand/testparity-mark.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&family=Spline+Sans+Mono:wght@400..700&display=swap' }],
    ['meta', { property: 'og:image', content: 'https://testparity.com/brand/testparity-readme-banner.jpg' }],
  ],

  vite: {
    plugins: [
      {
        name: 'parity-private-doc-guard',
        enforce: 'pre',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (privateDocRoute.test(req.url ?? '')) {
              res.statusCode = 404
              res.end('Not found')
              return
            }

            next()
          })
        },
      },
    ],
    resolve: {
      preserveSymlinks: true,
    },
    server: {
      allowedHosts: ['u.diderichsen.com'],
      fs: {
        allow: [websiteRoot],
      },
    },
  },

  themeConfig: {
    logo: {
      light: '/brand/testparity-logo-light.png',
      dark: '/brand/testparity-logo-dark.png',
      alt: 'TestParity',
    },
    siteTitle: false,

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Samples', link: '/guide/samples' },
      { text: 'Specs', link: '/specs/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
          ],
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Configuration', link: '/guide/configuration' },
            { text: 'Rules', link: '/guide/rules' },
            { text: 'Coverage', link: '/guide/coverage' },
            { text: 'Parity Coverage JSON', link: '/guide/parity-coverage-json' },
            { text: 'Why Global Coverage Lies', link: '/guide/why-global-coverage-lies' },
            { text: 'Samples', link: '/guide/samples' },
          ],
        },
        {
          text: 'Integrations',
          items: [
            { text: 'Pest Support', link: '/guide/pest-support' },
            { text: 'PHPUnit Support', link: '/guide/phpunit-support' },
            { text: 'CI Integration', link: '/guide/ci-integration' },
            { text: 'Changed-line Coverage', link: '/guide/pr-coverage' },
          ],
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Implementation Reference', link: '/guide/reference' },
            { text: 'Plugins', link: '/guide/plugins' },
            { text: 'Specs Overview', link: '/guide/specs' },
          ],
        },
      ],
      '/specs/': [
        {
          text: 'Specs',
          items: [
            { text: 'Index', link: '/specs/' },
            { text: 'Traceability', link: '/specs/TRACEABILITY' },
          ],
        },
        {
          text: 'S001 CLI Commands',
          items: [
            { text: 'Overview', link: '/specs/001-cli-commands/' },
            { text: 'Functional Requirements', link: '/specs/001-cli-commands/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/001-cli-commands/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/001-cli-commands/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/001-cli-commands/edge-cases' },
            { text: 'Success Criteria', link: '/specs/001-cli-commands/success-criteria' },
          ],
        },
        {
          text: 'S002 Rules System',
          items: [
            { text: 'Overview', link: '/specs/002-rules-system/' },
            { text: 'Functional Requirements', link: '/specs/002-rules-system/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/002-rules-system/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/002-rules-system/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/002-rules-system/edge-cases' },
            { text: 'Success Criteria', link: '/specs/002-rules-system/success-criteria' },
          ],
        },
        {
          text: 'S003 Coverage Readers',
          items: [
            { text: 'Overview', link: '/specs/003-coverage-readers/' },
            { text: 'Functional Requirements', link: '/specs/003-coverage-readers/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/003-coverage-readers/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/003-coverage-readers/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/003-coverage-readers/edge-cases' },
            { text: 'Success Criteria', link: '/specs/003-coverage-readers/success-criteria' },
          ],
        },
        {
          text: 'S004 Coverage Linkers',
          items: [
            { text: 'Overview', link: '/specs/004-coverage-linkers/' },
            { text: 'Functional Requirements', link: '/specs/004-coverage-linkers/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/004-coverage-linkers/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/004-coverage-linkers/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/004-coverage-linkers/edge-cases' },
            { text: 'Success Criteria', link: '/specs/004-coverage-linkers/success-criteria' },
          ],
        },
        {
          text: 'S005 Plugin System',
          items: [
            { text: 'Overview', link: '/specs/005-plugin-system/' },
            { text: 'Functional Requirements', link: '/specs/005-plugin-system/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/005-plugin-system/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/005-plugin-system/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/005-plugin-system/edge-cases' },
            { text: 'Success Criteria', link: '/specs/005-plugin-system/success-criteria' },
          ],
        },
        {
          text: 'S006 Configuration',
          items: [
            { text: 'Overview', link: '/specs/006-configuration/' },
            { text: 'Functional Requirements', link: '/specs/006-configuration/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/006-configuration/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/006-configuration/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/006-configuration/edge-cases' },
            { text: 'Success Criteria', link: '/specs/006-configuration/success-criteria' },
          ],
        },
        {
          text: 'S007 Path Mapping',
          items: [
            { text: 'Overview', link: '/specs/007-path-namespace-mapping/' },
            { text: 'Functional Requirements', link: '/specs/007-path-namespace-mapping/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/007-path-namespace-mapping/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/007-path-namespace-mapping/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/007-path-namespace-mapping/edge-cases' },
            { text: 'Success Criteria', link: '/specs/007-path-namespace-mapping/success-criteria' },
          ],
        },
        {
          text: 'S008 Output Formats',
          items: [
            { text: 'Overview', link: '/specs/008-output-formats/' },
            { text: 'Functional Requirements', link: '/specs/008-output-formats/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/008-output-formats/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/008-output-formats/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/008-output-formats/edge-cases' },
            { text: 'Success Criteria', link: '/specs/008-output-formats/success-criteria' },
          ],
        },
        {
          text: 'S009 Documentation',
          items: [
            { text: 'Overview', link: '/specs/009-documentation/' },
            { text: 'Functional Requirements', link: '/specs/009-documentation/functional-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/009-documentation/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/009-documentation/edge-cases' },
            { text: 'Success Criteria', link: '/specs/009-documentation/success-criteria' },
          ],
        },
        {
          text: 'S010 Testing and Binary',
          items: [
            { text: 'Overview', link: '/specs/010-testing-ci-binary/' },
            { text: 'Functional Requirements', link: '/specs/010-testing-ci-binary/functional-requirements' },
            { text: 'Non-Functional Requirements', link: '/specs/010-testing-ci-binary/non-functional-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/010-testing-ci-binary/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/010-testing-ci-binary/edge-cases' },
            { text: 'Success Criteria', link: '/specs/010-testing-ci-binary/success-criteria' },
          ],
        },
        {
          text: 'S011 Parity Test and Reports',
          items: [
            { text: 'Overview', link: '/specs/011-parity-test-per-test-reports/' },
            { text: 'Functional Requirements', link: '/specs/011-parity-test-per-test-reports/functional-requirements' },
            { text: 'Interface Requirements', link: '/specs/011-parity-test-per-test-reports/interface-requirements' },
            { text: 'Acceptance Scenarios', link: '/specs/011-parity-test-per-test-reports/acceptance-scenarios' },
            { text: 'Edge Cases', link: '/specs/011-parity-test-per-test-reports/edge-cases' },
            { text: 'Success Criteria', link: '/specs/011-parity-test-per-test-reports/success-criteria' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/testparity/cli' },
    ],
  },
})
