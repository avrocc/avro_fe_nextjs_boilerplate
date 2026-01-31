import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
  title: 'AVRO Documentation',
  description: 'AVRO project documentation'
}

const navbar = (
  <Navbar
    logo={<strong>AVRO Docs</strong>}
    projectLink="https://github.com/avrocc/avro_fe_nextjs_boilerplate"
  />
)

const footer = (
  <Footer>
    <p>MIT {new Date().getFullYear()} AVRO</p>
  </Footer>
)

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/avrocc/avro_fe_nextjs_boilerplate/tree/main"
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
