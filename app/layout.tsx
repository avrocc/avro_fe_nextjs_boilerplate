import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata = {
  title: 'AVRO Documentation',
  description: 'AVRO project documentation'
}

const banner = (
  <Banner storageKey="avro-docs-banner">
    🚀 Welcome to AVRO Documentation - Built with Nextra & AsciiDoc
  </Banner>
)

const navbar = (
  <Navbar
    logo={
      <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>
        📚 AVRO Docs
      </span>
    }
    projectLink="https://github.com/avrocc/avro_fe_nextjs_boilerplate"
  />
)

const footer = (
  <Footer>
    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '1rem' }}>
      <span>MIT {new Date().getFullYear()} © AVRO Project</span>
      <span>Built with Nextra & Next.js</span>
    </div>
  </Footer>
)

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head>
        <meta name="theme-color" content="#3b82f6" />
      </Head>
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/avrocc/avro_fe_nextjs_boilerplate/tree/main"
          editLink="Edit this page on GitHub"
          feedback={{ content: 'Question? Give us feedback →' }}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          toc={{ backToTop: true }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
