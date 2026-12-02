import { site } from "../config/site"
import type { PageMetadata } from "../types/site"

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return entities[character]
  })
}

export function renderMetadata(metadata: PageMetadata): string {
  const canonical = `${site.origin}${metadata.canonicalPath}`
  const image = `${site.origin}${site.image.path}`
  const socialDescription = metadata.socialDescription ?? metadata.description
  const meta = (attribute: "name" | "property", name: string, value: string) =>
    `<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`

  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    meta("name", "description", metadata.description),
    meta("name", "author", site.name),
    meta("name", "robots", metadata.robots),
    meta("name", "theme-color", site.themeColor),
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    meta("property", "og:type", metadata.type),
    meta("property", "og:site_name", site.name),
    meta("property", "og:title", metadata.title),
    meta("property", "og:description", socialDescription),
    meta("property", "og:url", canonical),
    meta("property", "og:locale", site.locale),
    meta("property", "og:image", image),
    meta("property", "og:image:secure_url", image),
    meta("property", "og:image:type", site.image.type),
    meta("property", "og:image:width", String(site.image.width)),
    meta("property", "og:image:height", String(site.image.height)),
    meta("property", "og:image:alt", site.image.alt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", metadata.title),
    meta("name", "twitter:description", socialDescription),
    meta("name", "twitter:image", image),
    meta("name", "twitter:image:alt", site.image.alt),
  ]

  if (metadata.structuredData) {
    const json = JSON.stringify(metadata.structuredData).replace(/</g, "\\u003c")
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }

  return tags.join("\n    ")
}
