import type { CaseStudy } from "../types/caseStudy"
import { enterpriseSecurityAssessment } from "./caseStudies/enterpriseSecurityAssessment"

// Add reviewed, publishable records here. Keep development records below.
const publishedCaseStudies: CaseStudy[] = [enterpriseSecurityAssessment]

// Vite removes this branch from normal production client and rendering builds.
// Only local development and the explicit development-preview build include it.
const developmentCaseStudies: CaseStudy[] =
  import.meta.env.DEV || import.meta.env.MODE === "development-preview"
    ? [
        {
          slug: "gke-modernization",
          title: "Cloud Platform Modernization on GKE",
          summary:
            "Development placeholder for a future production engineering case study. The narrative and supporting evidence have not been added.",
          classification: "production",
          status: "development",
          sections: [
            {
              id: "scope",
              title: "Case study scope",
              paragraphs: [
                "Development placeholder. Context, responsibilities, architecture decisions, migration safeguards and verified outcomes will be added after content review.",
              ],
            },
          ],
          seo: {
            title: "Development placeholder: Cloud Platform Modernization on GKE | Vinicius Teixeira",
            description:
              "Local development placeholder for a future GKE modernization case study. No production narrative or metrics are published here.",
          },
        },
      ]
    : []

export const caseStudies: CaseStudy[] = [
  ...publishedCaseStudies,
  ...developmentCaseStudies,
]
