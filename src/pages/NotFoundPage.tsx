import { Button } from "../components/Button/Button"
import "./DocumentPage.css"

export function NotFoundPage() {
  return (
    <section className="document-page container" aria-labelledby="not-found-title">
      <header className="document-page__header">
        <p className="document-page__label">404</p>
        <h1 id="not-found-title">Page not found.</h1>
        <p className="document-page__summary">
          This page could not be found. You can return to the portfolio to explore
          the engineering work and experience.
        </p>
      </header>
      <Button href="/">Return to portfolio</Button>
    </section>
  )
}
