import type { ReactNode } from "react"
import { Footer } from "../Footer/Footer"
import { Header } from "../Header/Header"

interface ApplicationLayoutProps {
  children: ReactNode
}

export function ApplicationLayout({ children }: ApplicationLayoutProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}
