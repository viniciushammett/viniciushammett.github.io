import type { CaseStudy } from "../../types/caseStudy"

interface CaseStudyCardProps {
  caseStudy: CaseStudy
  href: string
}

export function CaseStudyCard({ caseStudy, href }: CaseStudyCardProps) {
  const development =
    (import.meta.env.DEV || import.meta.env.MODE === "development-preview") &&
    caseStudy.status === "development"
  const editorialDraft = caseStudy.editorialState === "editorial-review"

  return (
    <article className="project-card case-study-card">
      <p className="project-card__category">
        {caseStudy.classificationLabel ?? (caseStudy.classification === "simulation"
          ? "SIMULATED ASSESSMENT"
          : "PRODUCTION ENGINEERING")}
      </p>
      <div className="project-card__body">
        <h3>{caseStudy.title}</h3>
        <p>{caseStudy.summary}</p>
      </div>
      <div className="case-study-card__footer">
        {development && (
          <p className="case-study-card__notice">
            {editorialDraft
              ? "Development draft · editorial review pending"
              : "Development placeholder · local preview only"}
          </p>
        )}
        <a
          href={href}
          aria-label={`${development ? "Preview" : "Read"} ${caseStudy.title}${development ? ` (development ${editorialDraft ? "draft" : "placeholder"})` : ""}`}
        >
          {development ? "Preview case study" : "Read case study"}
          <span aria-hidden="true"> →</span>
        </a>
      </div>
    </article>
  )
}
