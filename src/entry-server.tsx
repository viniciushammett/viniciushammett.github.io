import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import App from "./App"
import { site } from "./config/site"
import { notFoundRoute, resolveRoute, routes } from "./routes"
import { escapeHtml, renderMetadata } from "./seo/metadata"
import type { StaticPage } from "./types/site"

export function getStaticPages(): StaticPage[] {
  const pages = [...routes, notFoundRoute].map((route) => ({
    path: route.path,
    file: route.path.endsWith("/")
      ? `${route.path.slice(1)}index.html`
      : route.path.slice(1),
    kind: route.kind,
    development:
      route.kind === "case-study" && route.caseStudy.status === "development",
    metadata: route.metadata,
  }))

  const paths = new Set<string>()
  const files = new Set<string>()
  for (const page of pages) {
    if (
      !/^\/(?:[a-z0-9-]+\/)*$/.test(page.path) &&
      page.path !== "/404.html"
    ) {
      throw new Error(`Invalid static route: ${page.path}`)
    }
    if (paths.has(page.path) || files.has(page.file)) {
      throw new Error(`Duplicate static route: ${page.path}`)
    }
    if (page.metadata.canonicalPath !== page.path) {
      throw new Error(`Canonical does not match route: ${page.path}`)
    }
    paths.add(page.path)
    files.add(page.file)
  }
  return pages
}

export function renderDocument(template: string, pathname: string) {
  const route = resolveRoute(pathname)
  const body = renderToString(
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  )
  let html = template
  for (const [marker, content] of [
    ["<!--app-head-->", renderMetadata(route.metadata)],
    ["<!--app-html-->", body],
  ]) {
    if (html.split(marker).length !== 2) {
      throw new Error(`Expected one document marker: ${marker}`)
    }
    html = html.replace(marker, () => content)
  }
  return { html, status: route.kind === "not-found" ? 404 : 200 }
}

export function renderSitemap(): string {
  const entries = routes
    .filter((route) => route.metadata.robots === "index, follow")
    .map((route) => `  <url><loc>${escapeHtml(`${site.origin}${route.path}`)}</loc></url>`)
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
}
