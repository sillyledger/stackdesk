import type { Metadata } from 'next'
import { Fira_Sans, Open_Sans, Reddit_Mono } from 'next/font/google'
import './globals.css'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import { getEntries } from './lib/directory'
import { buildCategoryList } from './lib/categoryList'
import { SIDEBAR_KEY } from './lib/sidebarKey'
import { SITE_NAME, SITE_URL, SITE_TAGLINE, SITE_DESCRIPTION } from './lib/site'

const fira = Fira_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-fira',
  display: 'swap',
})
const open = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-open',
  display: 'swap',
})
const reddit = Reddit_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-reddit',
  adjustFontFallback: false,
  display: 'swap',
})

const defaultTitle = `${SITE_NAME}: ${SITE_TAGLINE}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s: ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: SITE_DESCRIPTION,
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const categories = buildCategoryList(await getEntries())

  return (
    <html lang="en" suppressHydrationWarning className={`${fira.variable} ${open.variable} ${reddit.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('${SIDEBAR_KEY}')==='collapsed')document.documentElement.dataset.sidebar='collapsed'}catch(e){}`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-LS8EH4PZD8"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-LS8EH4PZD8');`,
          }}
        />
      </head>
      <body>
        <Sidebar categories={categories} name={SITE_NAME.toLowerCase()} />
        <div className="shell-main">
          <main className="content"><div className="wrap">{children}</div></main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
