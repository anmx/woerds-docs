import type { Metadata } from 'next'
import type { PageMapItem } from 'nextra'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import type { ReactNode } from 'react'
import 'nextra-theme-docs/style.css'
import '../site.css'

const REPOSITORY = 'https://github.com/anmx/woerds-docs'

// The app icon: the white speech bubble with the ö cut out (the app's ic_woerds_mark) on Ocean blue.
const BUBBLE =
  'M42,32H66C72.627,32 78,37.373 78,44V58C78,64.627 72.627,70 66,70H50L40,79V70H42C35.373,70 30,64.627 30,58V44C30,37.373 35.373,32 42,32Z ' +
  'M54,45.2C59.4125,45.2 63.8,49.5875 63.8,55C63.8,60.4125 59.4125,64.8 54,64.8C48.5875,64.8 44.2,60.4125 44.2,55C44.2,49.5875 48.5875,45.2 54,45.2Z ' +
  'M54,49.8C56.872,49.8 59.2,52.128 59.2,55C59.2,57.872 56.872,60.2 54,60.2C51.128,60.2 48.8,57.872 48.8,55C48.8,52.128 51.128,49.8 54,49.8Z ' +
  'M49.5,39.3C50.9912,39.3 52.2,40.5088 52.2,42C52.2,43.4912 50.9912,44.7 49.5,44.7C48.0088,44.7 46.8,43.4912 46.8,42C46.8,40.5088 48.0088,39.3 49.5,39.3Z ' +
  'M58.5,39.3C59.9912,39.3 61.2,40.5088 61.2,42C61.2,43.4912 59.9912,44.7 58.5,44.7C57.0088,44.7 55.8,43.4912 55.8,42C55.8,40.5088 57.0088,39.3 58.5,39.3Z'

function Logo() {
  return (
    <span className="woerds-logo">
      <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#2A5EA7" />
        <path d={BUBBLE} fill="#FFFFFF" fillRule="evenodd" transform="translate(8.6,8.15) scale(0.9) translate(-28,-29)" />
      </svg>
      <b>wörds</b>
    </span>
  )
}

const LABELS = {
  en: { search: 'Search', noResults: 'No results', toc: 'On this page', backToTop: 'Back to top', footer: 'Open source under the Apache License 2.0, without warranty.' },
  de: { search: 'Suchen', noResults: 'Keine Treffer', toc: 'Auf dieser Seite', backToTop: 'Nach oben', footer: 'Offener Quellcode unter der Apache-Lizenz 2.0, ohne Gewähr.' }
} as const

type Lang = keyof typeof LABELS

export const metadata: Metadata = {
  title: { default: 'wörds', template: '%s – wörds' },
  description: 'wörds is a flashcard app for learning languages: vocabulary and verb forms, with spaced repetition, offline.'
}

// Nextra's routes leave out the language and rely on its middleware, which a static export does not have.
function withLanguage<T extends PageMapItem>(items: T[], lang: string): T[] {
  return items.map(item => ({
    ...item,
    ...('route' in item && { route: `/${lang}${item.route === '/' ? '' : item.route}` }),
    ...('children' in item && { children: withLanguage(item.children, lang) })
  }))
}

export function generateStaticParams() {
  return Object.keys(LABELS).map(lang => ({ lang }))
}

export default async function RootLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const labels = LABELS[lang as Lang]
  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={<Navbar logo={<Logo />} logoLink={`/${lang}`} projectLink={REPOSITORY} />}
          footer={<Footer>{labels.footer}</Footer>}
          pageMap={withLanguage(await getPageMap(`/${lang}`), lang)}
          docsRepositoryBase={`${REPOSITORY}/tree/main`}
          editLink={null}
          feedback={{ content: null }}
          copyPageButton={false}
          toc={{ title: labels.toc, backToTop: labels.backToTop }}
          search={<Search placeholder={labels.search} emptyResult={labels.noResults} />}
          i18n={[
            { locale: 'en', name: 'English' },
            { locale: 'de', name: 'Deutsch' }
          ]}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
