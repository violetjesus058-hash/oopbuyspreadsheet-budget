import { defineConfig } from 'vitepress'

const hostname = 'https://oopbuyspreadsheet-budget.com'
const siteTitle = 'Best Oopbuy Budget Spreadsheet 2026 | 2,500+ Affordable Finds with QC Photos'
const siteDescription = 'Explore the ultimate Oopbuy budget spreadsheet updated daily. Discover 2,500+ verified affordable sneakers, hoodies, and streetwear finds under $25 with real QC photos and USD pricing.'

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  srcExclude: ['README.md'],

  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-KJ455LX2' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    `],
    ['meta', { name: 'google-site-verification', content: 'Q9JAXKb2FFit15DXAPuWtQqccOKWlb2w7NImYLu4x0s' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: `${hostname}/favicon.png` }],
    ['script', {}, `
      (function() {
        function sendTracking(eventName) {
          if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, {
              event_category: 'directory_navigation',
              event_label: eventName,
              value: 1.0
            });
          }
        }
        function bindTracking() {
          document.querySelectorAll('a.cta-spreadsheet, a.hero-action, a.wide-cta, a.text-button').forEach(function(el) {
            if (!el.dataset.tracked) {
              el.dataset.tracked = '1';
              el.addEventListener('click', function() { sendTracking('external_directory_click'); });
            }
          });
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindTracking);
        else bindTracking();
        new MutationObserver(bindTracking).observe(document.body, { childList: true, subtree: true });
      })();
    `],
  ],

  transformHead({ pageData }) {
    const path = pageData.relativePath === 'privacy-policy.md' ? '/privacy-policy/' : '/'
    const url = `${hostname}${path}`
    const pageTitle = pageData.frontmatter?.title || siteTitle
    const pageDescription = pageData.frontmatter?.description || siteDescription
    const faqSchema = pageData.relativePath === 'index.md' ? JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [{"@type":"Question","name":"How often are the external links reviewed?","acceptedAnswer":{"@type":"Answer","text":"The directory is intended to be reviewed weekly, but external links, prices, stock, images, and shipping information can change at any time. Confirm current details on the destination page."}},{"@type":"Question","name":"Does the lowest item price equal the final delivered cost?","acceptedAnswer":{"@type":"Answer","text":"Not necessarily. International shipping, packaging, taxes, exchange rates, service fees, and minimum charges may change the final total. Compare the complete estimate before payment."}},{"@type":"Question","name":"Does this website sell or fulfill the listed products?","acceptedAnswer":{"@type":"Answer","text":"No. Oopbuy Spreadsheet Budget is an independent discovery and navigation resource. It does not process orders, payments, warehouse inspections, shipping, refunds, or after-sales support."}}]
    }) : null
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ...(faqSchema ? [['script', { type: 'application/ld+json' }, faqSchema]] : []),
    ]
  },

  themeConfig: {
    logo: { src: '/favicon.png', alt: 'Oopbuy Spreadsheet Budget logo' },
    siteTitle,
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Under $10', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&price=under-10&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Under $20', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&price=under-20&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Budget Sneakers', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=sneakers&price=under-20&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Winter Hoodies', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=hoodies&season=winter&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Summer Tees', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=tees&season=summer&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Brands', link: '/#featured-brands' },
      { text: 'All Finds', link: 'https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav', target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: 'Privacy Policy', link: '/privacy-policy/' },
    ],
    sidebar: false,
    outline: false,
  },

  sitemap: {
    hostname,
    transformItems(items) {
      return items.map((item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }))
    },
  },
})
