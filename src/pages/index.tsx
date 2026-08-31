import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';

import { home } from 'virtual:content';

const siteUrl = 'https://local.gasket.dev-godaddy.com:5003';
const pageUrl = `${siteUrl}/`;
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Hello World',
      url: pageUrl,
    },
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Hello World',
      url: pageUrl,
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      name: 'Hello World | System Ready',
      url: pageUrl,
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
      datePublished: '2026-08-31',
      dateModified: '2026-08-31',
    },
  ],
};

const reveal = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: 'easeOut' as const },
  }),
} as const;

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Hello World | System Ready</title>
        <meta name="description" content="A friendly terminal-inspired welcome." />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Hello World | System Ready" />
        <meta property="og:description" content="A friendly terminal-inspired welcome." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${siteUrl}/favicon.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hello World | System Ready" />
        <meta name="twitter:description" content="A friendly terminal-inspired welcome." />
        <meta name="twitter:image" content={`${siteUrl}/favicon.svg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main className="terminal-canvas relative isolate flex min-h-screen overflow-hidden bg-background px-5 py-6 text-foreground sm:px-8 sm:py-8 lg:px-12 lg:py-10">
        <div className="terminal-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="terminal-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 flex w-full flex-col">
          <header className="flex items-center justify-between border-b border-border pb-4 sm:pb-5">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="terminal-mark flex h-7 w-7 items-center justify-center border border-primary text-sm font-semibold text-primary" aria-hidden="true">
                &gt;_
              </span>
              <span className="hidden sm:inline">hello-world / local</span>
            </div>

            <div className="flex items-center gap-2 text-[0.68rem] text-muted-foreground">
              <span className="status-pulse h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>{home.status}</span>
            </div>
          </header>

          <section className="flex flex-1 items-center py-20 sm:py-24" aria-labelledby="welcome-heading">
            <div className="w-full max-w-5xl">
              <motion.p
                className="mb-5 text-xs text-primary sm:mb-7 sm:text-sm"
                custom={0.05}
                initial="hidden"
                animate="visible"
                variants={reveal}
              >
                {home.prompt}
              </motion.p>

              <motion.h1
                id="welcome-heading"
                className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-7xl md:text-8xl lg:text-9xl"
                custom={0.16}
                initial="hidden"
                animate="visible"
                variants={reveal}
              >
                {home.headline}
                <span className="terminal-cursor ml-1 inline-block h-[0.78em] w-[0.12em] translate-y-[0.08em] bg-primary" aria-hidden="true" />
              </motion.h1>

              <motion.p
                className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:mt-10 sm:text-lg"
                custom={0.28}
                initial="hidden"
                animate="visible"
                variants={reveal}
              >
                {home.message}
              </motion.p>
            </div>
          </section>

          <footer className="flex items-center justify-between border-t border-border pt-4 text-[0.68rem] text-muted-foreground sm:pt-5">
            <span>{home.footer}</span>
            <span className="hidden sm:inline">01 / 01</span>
          </footer>
        </div>
      </main>
    </>
  );
}
