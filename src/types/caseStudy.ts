export interface CaseStudySection {
  id: string
  title: string
  paragraphs: string[]
  blocks?: CaseStudyBlock[]
}

export interface CaseStudyTopic {
  title: string
  description: string
}

export interface IllustrativeRisk {
  id: string
  title: string
  businessImpact: string
  defensiveControl: string
  validationCriteria: string[]
}

export interface RemediationPriority {
  priority: "Preparation" | "Immediate" | "Near-term" | "Continuous"
  title: string
  recommendations: string[]
}

export interface ReferenceArchitecture {
  id: string
  title: string
  description: string
  caption: string
  width: number
  height: number
  boundaries: {
    id: string
    label: string
    x: number
    y: number
    width: number
    height: number
  }[]
  nodes: {
    id: string
    labels: string[]
    details: string[]
    x: number
    y: number
    width: number
    height: number
    emphasis?: boolean
  }[]
  connections: {
    id: string
    path: string
    kind?: "required" | "unnecessary" | "monitoring"
    label?: { text: string; x: number; y: number }
  }[]
  legend?: { kind: "required" | "unnecessary" | "monitoring"; text: string }[]
}

export type CaseStudyBlock =
  | { type: "topics"; items: CaseStudyTopic[] }
  | { type: "reference-architecture"; diagram: ReferenceArchitecture }
  | { type: "risks"; notice?: string; items: IllustrativeRisk[] }
  | { type: "roadmap"; items: RemediationPriority[] }
  | { type: "steps"; items: CaseStudyTopic[] }
  | { type: "checklist"; title: string; items: string[] }

export interface CaseStudyInformation {
  author: string
  context: string
  completed: { label: string; dateTime: string }
  completionLabel?: string
  perspective: string
}

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  subtitle?: string
  information?: CaseStudyInformation
  classification: "production" | "simulation"
  classificationLabel?: string
  status: "development" | "published"
  editorialState?: "placeholder" | "editorial-review"
  sections: CaseStudySection[]
  seo: {
    title: string
    description: string
  }
}
