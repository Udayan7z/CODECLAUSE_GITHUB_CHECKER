import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'GitHub Explorer',
  description: 'Search and browse GitHub repositories',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <h1 className="logo">
              <Link href="/">GitHub Explorer</Link>
            </h1>
            <nav>
              <Link href="/">Search</Link>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          <div className="container">Powered by GitHub API</div>
        </footer>
      </body>
    </html>
  )
}
