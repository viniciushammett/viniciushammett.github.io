import type { CaseStudy } from "./caseStudy.ts"

export interface PageMetadata {
  title: string
  description: string
  socialDescription?: string
  canonicalPath: string
  type: "website" | "article"
  robots: "index, follow" | "noindex, nofollow"
  structuredData?: Record<string, unknown>
}

export type Route =
  | { kind: "home"; path: "/"; metadata: PageMetadata }
  | {
      kind: "case-study"
      path: string
      metadata: PageMetadata
      caseStudy: CaseStudy
    }
  | { kind: "not-found"; path: "/404.html"; metadata: PageMetadata }

export interface StaticPage {
  path: string
  file: string
  kind: Route["kind"]
  development: boolean
  metadata: PageMetadata
}

export interface StaticRenderer {
  getStaticPages: () => StaticPage[]
  renderDocument: (
    template: string,
    pathname: string,
  ) => { html: string; status: number }
  renderSitemap: () => string
}
