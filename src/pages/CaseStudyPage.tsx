import type { CaseStudy } from "../types/caseStudy"
import { CaseStudyBlocks } from "../components/CaseStudy/CaseStudyBlocks"
import "./DocumentPage.css"

interface CaseStudyPageProps {
  caseStudy: CaseStudy
}

export function CaseStudyPage({ caseStudy }: CaseStudyPageProps) {
  const information = caseStudy.information
  const development =
    (import.meta.env.DEV || import.meta.env.MODE === "development-preview") &&
    caseStudy.status === "development"

  return (
    <article className="document-page container">
      <a className="document-page__back" href="/#projects">
        ← Back to engineering work
      </a>

      <header className="document-page__header">
        <p className="document-page__label">
          {caseStudy.classificationLabel ?? (caseStudy.classification === "simulation"
            ? "SIMULATED ASSESSMENT"
            : "PRODUCTION ENGINEERING CASE STUDY")}
        </p>
        {development && (
          <p className="document-page__notice">
            {caseStudy.editorialState === "editorial-review"
              ? "Development draft — local preview only. Awaiting final editorial approval."
              : "Development placeholder — local preview only. Content pending review."}
          </p>
        )}
        <h1>{caseStudy.title}</h1>
        <p className="document-page__summary">{caseStudy.subtitle ?? caseStudy.summary}</p>
        {information && (
          <dl className="document-page__information" aria-label="Article information">
            <div><dt>Author</dt><dd>{information.author}</dd></div>
            <div><dt>Context</dt><dd>{information.context}</dd></div>
            <div>
              <dt>{information.completionLabel ?? "Completed"}</dt>
              <dd><time dateTime={information.completed.dateTime}>{information.completed.label}</time></dd>
            </div>
            <div><dt>Perspective</dt><dd>{information.perspective}</dd></div>
          </dl>
        )}
      </header>

      {caseStudy.sections.length > 3 && (
        <nav className="document-page__navigation" aria-label="Article navigation">
          <p>In this article</p>
          <ol>
            {caseStudy.sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
            ))}
          </ol>
        </nav>
      )}

      {caseStudy.sections.map((section) => (
        <section
          className="document-page__section"
          key={section.id}
          aria-labelledby={section.id}
        >
          <h2 id={section.id}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.blocks && <CaseStudyBlocks blocks={section.blocks} />}
        </section>
      ))}
    </article>
  )
}
