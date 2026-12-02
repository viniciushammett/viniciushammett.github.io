import { links } from "./links"
import type { PageMetadata } from "../types/site"

export const professionalIdentity = {
  name: "Vinicius Teixeira",
  headline: "Principal DevSecOps Engineer",
  supportingHeadline: "Engineering secure and resilient platforms.",
  summary:
    "Bridging cloud architecture, site reliability, infrastructure automation and cybersecurity to build secure, reliable and scalable systems.",
}

export const site = {
  origin: "https://viniciushammett.github.io",
  name: professionalIdentity.name,
  locale: "en_US",
  themeColor: "#09090e",
  image: {
    path: "/social/portfolio-v2.png",
    type: "image/png",
    width: 1200,
    height: 630,
    alt: `${professionalIdentity.name}, ${professionalIdentity.headline}. ${professionalIdentity.supportingHeadline}`,
  },
}

export const homeMetadata: PageMetadata = {
  title: `${professionalIdentity.name} | ${professionalIdentity.headline}`,
  description: professionalIdentity.summary,
  canonicalPath: "/",
  type: "website",
  robots: "index, follow",
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${site.origin}/`,
    sameAs: [links.github, links.linkedin],
    jobTitle: professionalIdentity.headline,
    knowsAbout: [
      "DevSecOps",
      "Security Engineering",
      "Security Architecture",
      "Identity and Access Management",
      "Vulnerability Assessment",
      "Site Reliability Engineering",
      "Platform Engineering",
      "Cloud Infrastructure",
      "Kubernetes",
      "Observability",
      "Infrastructure Automation",
    ],
  },
}
