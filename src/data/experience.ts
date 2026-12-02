import type { ExperienceItem } from "../types/portfolio"

export const experience: ExperienceItem[] = [
  {
    id: "01",
    category: "RECENT EXPERIENCE",
    role: "Principal DevSecOps/SRE Engineer",
    company: "CI&T",
    period: {
      start: { label: "December 2025", dateTime: "2025-12" },
      end: { label: "August 2026", dateTime: "2026-08" },
    },
    workArrangement: "Remote",
    description: [
      "Provided technical leadership across cloud infrastructure, platform engineering, DevSecOps and site reliability, connecting architectural decisions with business objectives and operational resilience.",
      "Designed and evolved CI/CD pipelines, governed infrastructure automation with Terraform on Google Cloud, and supported Kubernetes-based platforms with a focus on scalability, security and observability.",
      "Collaborated across engineering, data, security and product teams, driving technical alignment, risk-informed decisions, mentorship and end-to-end ownership from architecture to production operations.",
    ].join("\n\n"),
    highlights: [
      "Technical Leadership",
      "DevSecOps",
      "GCP",
      "Kubernetes",
      "Terraform",
      "CI/CD",
      "SLIs & SLOs",
      "Architecture Decisions",
      "Stakeholder Management",
    ],
  },
  {
    id: "02",
    category: "CLOUD & RELIABILITY",
    role: "Senior SRE / Cloud Engineer",
    description:
      "Designed, operated and modernized cloud-native production environments with a strong focus on Kubernetes, reliability, observability, automation and secure infrastructure.",
    highlights: [
      "Kubernetes Production Operations",
      "Cloud Infrastructure",
      "Observability",
      "GitOps & Automation",
      "Incident Response",
    ],
  },
  {
    id: "03",
    category: "LEADERSHIP",
    role: "DevOps Coordinator",
    description:
      "Led CloudOps and DevOps operations supporting critical environments, combining technical ownership with incident management, team coordination, hiring and continuous operational improvement.",
    highlights: [
      "Technical Leadership",
      "24/7 Operations",
      "Incident Management",
      "Hiring & Mentoring",
      "Cloud Operations",
    ],
  },
  {
    id: "04",
    category: "ENGINEERING FOUNDATION",
    role: "Infrastructure & Systems Engineering",
    description:
      "Built a broad infrastructure foundation across Linux, Windows, networking, databases and enterprise operations before moving deeper into cloud and reliability engineering.",
    highlights: [
      "Linux",
      "Windows",
      "Networking",
      "SQL",
      "Enterprise Infrastructure",
    ],
  },
]
