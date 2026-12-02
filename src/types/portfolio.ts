export interface Project {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  highlights: string[]
  url: string
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  category: string
  role: string
  company?: string
  period?: {
    start: { label: string; dateTime: string }
    end: { label: string; dateTime: string }
  }
  workArrangement?: string
  description: string
  highlights: string[]
}

export interface Metric {
  value: string
  label: string
}
