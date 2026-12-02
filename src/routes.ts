import { homeMetadata } from "./config/site"
import { caseStudies } from "./data/caseStudies"
import type { Route } from "./types/site"

export const routes: Route[] = [
  { kind: "home", path: "/", metadata: homeMetadata },
  ...caseStudies.filter(
    (caseStudy) =>
      caseStudy.status === "published" ||
      import.meta.env.DEV ||
      import.meta.env.MODE === "development-preview",
  ).map(
    (caseStudy): Route => ({
      kind: "case-study",
      path: `/case-studies/${caseStudy.slug}/`,
      caseStudy,
      metadata: {
        ...caseStudy.seo,
        canonicalPath: `/case-studies/${caseStudy.slug}/`,
        type: "article",
        robots:
          caseStudy.status === "development"
            ? "noindex, nofollow"
            : "index, follow",
      },
    }),
  ),
]

export const notFoundRoute: Route = {
  kind: "not-found",
  path: "/404.html",
  metadata: {
    title: "Page not found | Vinicius Teixeira",
    description: "This page could not be found. Return to the portfolio homepage.",
    canonicalPath: "/404.html",
    type: "website",
    robots: "noindex, nofollow",
  },
}

export function normalizePathname(pathname: string): string {
  if (pathname === "/index.html") return "/"
  if (pathname.endsWith("/index.html")) return pathname.slice(0, -10)
  if (pathname.endsWith("/") || pathname === "/404.html") return pathname
  return `${pathname}/`
}

export function resolveRoute(pathname: string): Route {
  const path = normalizePathname(pathname)
  return routes.find((route) => route.path === path) ?? notFoundRoute
}
