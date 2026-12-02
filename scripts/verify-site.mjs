import assert from "node:assert/strict"
import { readFile, readdir, stat } from "node:fs/promises"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { getSiteOptions } from "./site-options.mjs"

const origin = "https://viniciushammett.github.io"
const developmentPaths = [
  "/case-studies/gke-modernization/",
]
const securityPath = "/case-studies/enterprise-security-assessment/"

/** @param {string} hex */
function luminance(hex) {
  const full = hex.length === 4 ? hex.replace(/[^#]/g, (digit) => digit + digit) : hex
  const pairs = full.slice(1).match(/../g)
  assert(pairs, `Invalid color: ${hex}`)
  const channels = pairs.map((pair) => {
    const value = parseInt(pair, 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

/** @param {string} foreground @param {string} background */
function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
  return (values[0] + 0.05) / (values[1] + 0.05)
}

/** @param {string} value @param {RegExp} pattern */
function capture(value, pattern) {
  const match = value.match(pattern)
  assert(match, `Missing expected content: ${pattern}`)
  return match[1]
}

/** @param {string} value */
function decodeHtml(value) {
  return value.replace(/&(amp|lt|gt|quot|#39);/g, (_, entity) => {
    /** @type {Record<string, string>} */
    const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" }
    return entities[entity]
  })
}

/** @param {string} tag */
function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [
      match[1],
      decodeHtml(match[2]),
    ]),
  )
}

/** @param {string} directory @returns {Promise<string[]>} */
async function listFiles(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      files.push(...(await listFiles(resolve(directory, entry.name))))
    } else {
      files.push(resolve(directory, entry.name))
    }
  }
  return files
}

/** @param {{ outDir: string, serverDir: string, includeDevelopment: boolean }} options */
export async function verifySite(options) {
  const { outDir, serverDir, includeDevelopment } = options
  /** @type {import('../src/types/site.ts').StaticRenderer} */
  const renderer = await import(pathToFileURL(resolve(serverDir, "entry-server.js")).href)
  const pages = renderer.getStaticPages()
  const paths = pages.map((page) => page.path)
  assert(paths.includes("/") && paths.includes("/404.html"))
  for (const path of developmentPaths) {
    const page = pages.find((item) => item.path === path)
    if (includeDevelopment) {
      assert(page?.development, `Missing development-only case route: ${path}`)
      assert.equal(page.metadata.robots, "noindex, nofollow")
    } else assert(!page, `Development route in production: ${path}`)
  }
  const securityPage = pages.find((page) => page.path === securityPath)
  assert(securityPage && !securityPage.development, "Published security case must exist in both builds")
  assert.equal(securityPage.metadata.robots, "index, follow")

  const files = await listFiles(outDir)
  assert(!files.includes(resolve(outDir, "og-image.png")), "Removed legacy sharing image must not be emitted")
  await stat(resolve(outDir, "social/portfolio-v2.svg"))
  const cssFiles = files.filter((file) => file.endsWith(".css"))
  const css = (await Promise.all(cssFiles.map((file) => readFile(file, "utf8")))).join("\n")
  const colors = Object.fromEntries(
    [...css.matchAll(/--color-([\w-]+):\s*(#[\da-fA-F]{3,6})\b/g)]
      .map((match) => [match[1], match[2]]),
  )
  for (const background of ["bg", "surface", "surface-raised", "surface-hover"]) {
    for (const foreground of ["text-subtle", "text-muted", "primary-soft"]) {
      assert(
        contrast(colors[foreground], colors[background]) >= 4.5,
        `Insufficient text contrast: ${foreground} on ${background}`,
      )
    }
  }
  for (const background of ["primary-action", "primary-action-hover"]) {
    assert(contrast("#ffffff", colors[background]) >= 4.5, `Button contrast: ${background}`)
  }
  assert.match(css, /prefers-reduced-motion:\s*reduce/)
  assert.deepEqual(
    files.filter((file) => file.endsWith(".html")).sort(),
    pages.map((page) => resolve(outDir, page.file)).sort(),
    "HTML output must match the route registry exactly",
  )

  const sitemap = await readFile(resolve(outDir, "sitemap.xml"), "utf8")
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  assert.deepEqual(
    sitemapUrls.sort(),
    pages
      .filter((page) => page.metadata.robots === "index, follow")
      .map((page) => `${origin}${page.path}`)
      .sort(),
    "Sitemap must contain only indexable routes",
  )

  const titles = new Set()
  const descriptions = new Set()
  const canonicals = new Set()
  let checkedLinks = 0

  for (const page of pages) {
    const html = await readFile(resolve(outDir, page.file), "utf8")
    assert.match(html, /<!doctype html>/i)
    assert(!html.includes("<!--app-"), `Unrendered template: ${page.path}`)
    assert.equal((html.match(/<main\b/g) ?? []).length, 1)
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
    assert.match(html, /<div id="root"><a class="skip-link" href="#main-content">/)
    assert.match(html, /<main id="main-content" tabindex="-1">/)
    assert.match(html, /aria-expanded="false" aria-controls="mobile-navigation"/)
    assert.match(html, /id="mobile-navigation" class="mobile-menu" hidden=""/)
    const head = capture(html, /<head>(.*?)<\/head>/s)
    const titleMatches = [...head.matchAll(/<title>(.*?)<\/title>/g)]
    assert.equal(titleMatches.length, 1)
    const title = decodeHtml(titleMatches[0][1])
    assert.equal(title, page.metadata.title)
    assert(!titles.has(title), `Duplicate title: ${page.path}`)
    titles.add(title)

    const metaTags = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => attributes(match[0]))
    /** @param {string} name */
    const meta = (name) => {
      const matches = metaTags.filter((tag) => tag.name === name || tag.property === name)
      assert.equal(matches.length, 1, `Expected one ${name}: ${page.path}`)
      return matches[0].content
    }
    const description = meta("description")
    assert.equal(description, page.metadata.description)
    assert(!descriptions.has(description), `Duplicate description: ${page.path}`)
    descriptions.add(description)

    if (page.kind === "home") {
      const main = capture(html, /<main\b[^>]*>(.*?)<\/main>/s)
      const sectionIds = [...main.matchAll(/<section\b[^>]*>/g)]
        .map((match) => attributes(match[0]).id)
      assert.deepEqual(sectionIds, [
        "top", "professional-metrics", "projects", "capabilities",
        "experience", "about", "principles", "contact",
      ])
      const heading = decodeHtml(capture(main, /<h1\b[^>]*>(.*?)<\/h1>/s))
        .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
      assert.equal(heading, "Principal DevSecOps Engineer")
      assert.match(main, /class="hero__name">Vinicius Teixeira<\/p>/)
      assert(main.includes("Engineering secure and resilient platforms."))
      assert(main.includes(description))
      const metrics = capture(main, /<section id="professional-metrics"[^>]*>(.*?)<\/section>/s)
      for (const [value, label] of [
        ["10+", "Years in Technology"], ["5+", "Years in SRE"],
        ["3", "Cloud Platforms"], ["24/7", "Production Operations"],
      ]) {
        assert(metrics.includes(`<strong>${value}</strong><span>${label}</span>`))
      }
      for (const capability of [
        "Security architecture and hardening", "Identity and access management",
        "Vulnerability assessment", "Offensive security methodology",
        "Infrastructure and application security", "Security automation and DevSecOps",
      ]) assert(main.includes(capability), `Missing security capability: ${capability}`)

      const lifecycle = capture(main, /<ol class="architecture-panel__flow"[^>]*>(.*?)<\/ol>/s)
      const stages = [...lifecycle.matchAll(/<div class="architecture-node[^>]*>(.*?)<\/div>/g)]
        .map((match) => match[1])
      assert.deepEqual(stages, ["Developer", "Secure Delivery", "Cloud Platform", "Production"])
      for (const concept of ["CI/CD", "GitOps", "Kubernetes", "IAM", "Observability", "RELIABILITY", "Security Gates", "SECURITY"]) {
        assert(main.includes(concept), `Missing conceptual architecture element: ${concept}`)
      }
      const principles = capture(main, /<section id="principles"[^>]*>(.*?)<\/section>/s)
      assert.equal((principles.match(/class="principle"/g) ?? []).length, 6)
      assert(principles.includes("Security should be engineered into every layer, not treated as a final checkpoint."))

      const person = JSON.parse(capture(html, /<script type="application\/ld\+json">(.*?)<\/script>/s))
      assert.equal(person.name, "Vinicius Teixeira")
      assert.equal(person.jobTitle, "Principal DevSecOps Engineer")
      assert(!JSON.stringify(person.worksFor ?? "").includes("CI&T"), "Completed CI&T employment must not be presented as ongoing")
      const experienceSection = capture(main, /<section id="experience"[^>]*>(.*?)<\/section>/s)
      assert(experienceSection.includes("Leading engineering across cloud, reliability and security."))
      const experienceItems = [...experienceSection.matchAll(/<article class="experience-item">(.*?)<\/article>/gs)]
        .map((match) => match[1])
      assert.equal(experienceItems.length, 4)
      const expectedExperience = [
        ["01", "RECENT EXPERIENCE", "Principal DevSecOps/SRE Engineer"],
        ["02", "CLOUD & RELIABILITY", "Senior SRE / Cloud Engineer"],
        ["03", "LEADERSHIP", "DevOps Coordinator"],
        ["04", "ENGINEERING FOUNDATION", "Infrastructure & Systems Engineering"],
      ]
      for (const [index, item] of experienceItems.entries()) {
        const [id, category, role] = expectedExperience[index]
        assert.equal(decodeHtml(capture(item, /<h3>(.*?)<\/h3>/s)), role)
        const itemMetadata = capture(item, /class="experience-item__meta"[^>]*>(.*?)<\/div>/s)
        assert.deepEqual([...itemMetadata.matchAll(/<span>(.*?)<\/span>/g)].map((match) => decodeHtml(match[1])), [category, id])
        assert.equal(item.includes('class="experience-item__employment"'), index === 0, "Employment metadata is supplied only for CI&T")
        if (index === 0) {
          assert(item.includes('<dd class="experience-item__company">CI&amp;T</dd>'))
          assert.match(item, /<time datetime="2025-12">December 2025<\/time> – <time datetime="2026-08">August 2026<\/time>/i)
          assert(item.includes("<dt>Work arrangement</dt><dd>Remote</dd>"))
          assert.equal((item.match(/<p>/g) ?? []).length, 3)
          assert.deepEqual([...item.matchAll(/<span class="tag">(.*?)<\/span>/g)].map((match) => decodeHtml(match[1])), [
            "Technical Leadership", "DevSecOps", "GCP", "Kubernetes", "Terraform",
            "CI/CD", "SLIs & SLOs", "Architecture Decisions", "Stakeholder Management",
          ])
          assert(!/\b(?:Present|Current|Ongoing)\b/i.test(item))
        }
      }
      const manifest = JSON.parse(await readFile(resolve(outDir, "site.webmanifest"), "utf8"))
      assert.equal(manifest.name, title)
      assert.equal(manifest.description, description)
      for (const path of developmentPaths) {
        assert.equal(main.includes(`href="${path}"`), includeDevelopment)
      }
      const securityCard = [...main.matchAll(/<article class="project-card case-study-card">(.*?)<\/article>/gs)]
        .find((match) => match[1].includes(`href="${securityPath}"`))
      assert(securityCard, "Homepage must include the published security card")
      assert(securityCard[1].includes("Read case study"))
      assert(!/Development (?:draft|placeholder)|Preview case study/.test(securityCard[1]))
    }
    assert.equal(meta("robots"), page.metadata.robots)
    assert.equal(meta("og:title"), title)
    assert.equal(meta("twitter:title"), title)
    assert.equal(meta("og:type"), page.metadata.type)
    const socialDescription = page.metadata.socialDescription ?? description
    assert.equal(meta("og:description"), socialDescription)
    assert.equal(meta("twitter:description"), socialDescription)
    assert.equal(meta("twitter:card"), "summary_large_image")
    const canonicalTags = [...html.matchAll(/<link\b[^>]*>/g)]
      .map((match) => attributes(match[0]))
      .filter((tag) => tag.rel === "canonical")
    assert.equal(canonicalTags.length, 1)
    const canonical = canonicalTags[0].href
    assert.equal(canonical, `${origin}${page.path}`)
    assert.equal(meta("og:url"), canonical)
    assert(!canonicals.has(canonical), `Duplicate canonical: ${page.path}`)
    canonicals.add(canonical)

    const imageUrl = new URL(meta("og:image"))
    assert.equal(imageUrl.origin, origin)
    assert.equal(imageUrl.href, `${origin}/social/portfolio-v2.png`)
    assert.equal(meta("og:image:secure_url"), imageUrl.href)
    assert.equal(meta("twitter:image"), imageUrl.href)
    assert(meta("og:image:alt") && meta("twitter:image:alt"))
    const image = await readFile(resolve(outDir, imageUrl.pathname.slice(1)))
    assert.equal(image.toString("hex", 0, 8), "89504e470d0a1a0a")
    assert.equal(Number(meta("og:image:width")), image.readUInt32BE(16))
    assert.equal(Number(meta("og:image:height")), image.readUInt32BE(20))

    for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      JSON.parse(match[1])
    }
    if (page.kind === "case-study") {
      assert.match(html, /<article\b/)
      if (page.development) {
        assert.match(html, /Development (?:placeholder|draft)/)
        assert.equal(meta("robots"), "noindex, nofollow")
      }
    }

    if (page.path === securityPath) {
      assert.equal(meta("robots"), "index, follow")
      assert(!/Development (?:draft|placeholder)|local preview only|Awaiting final editorial approval/.test(html))
      assert(!html.includes('class="document-page__notice"'))
      assert(html.includes("Illustrative Security Engineering Case — HTB Academy-inspired"))
      assert(html.includes("An illustrative security engineering case study inspired by HTB Academy training."))
      assert(description.startsWith("Original illustrative security engineering case inspired by HTB Academy training"))
      assert(description.includes("fictional scenario"))
      assert(html.includes("How would you reduce the blast radius of an exposed service without disrupting the business-critical workflows that depend on it?"))
      const sections = [...html.matchAll(/<h2 id="([^"]*)"/g)].map((match) => match[1])
      assert.deepEqual(sections, [
        "executive-summary", "context-and-scope", "fictional-enterprise-scenario", "assessment-methodology",
        "reference-architecture", "ownership-and-acceptance", "risk-and-remediation", "defensive-engineering-strategy", "controlled-rollout",
        "remediation-roadmap", "validation-strategy", "key-takeaways",
      ])
      const navigation = capture(html, /<nav class="document-page__navigation"[^>]*>(.*?)<\/nav>/s)
      assert.match(navigation, /<ol>/)
      for (const section of sections) assert(navigation.includes(`href="#${section}"`))
      assert.match(html, /<ul class="risk-remediation-list" role="list">/)
      assert(!html.includes('<ol class="risk-remediation-list"'))
      assert.match(html, /<ol class="remediation-roadmap">/)
      assert.equal((html.match(/class="risk-remediation"/g) ?? []).length, 6)
      for (const label of ["Potential business impact", "Recommended defensive control", "Proposed validation criteria"]) {
        assert.equal(html.split(label).length - 1, 6)
      }
      assert(html.includes("They are not observed laboratory findings."))
      assert(html.includes("They are unranked illustrative risks, not verified findings or severity ratings."))
      assert(!html.includes("Illustrative risks only"), "Redundant risk disclosure must remain removed")
      assert(html.includes("These controls have not been implemented or validated"))
      assert.equal(html.split("versioned change records and their applicable deployment window and rollout scope").length - 1, 4)
      assert(html.includes("a policy-version field is not assumed in every event"))
      const information = capture(html, /<dl class="document-page__information"[^>]*>(.*?)<\/dl>/s)
      const informationFields = Object.fromEntries(
        [...information.matchAll(/<div><dt>(.*?)<\/dt><dd>(.*?)<\/dd><\/div>/gs)]
          .map((match) => [match[1], decodeHtml(match[2].replace(/<[^>]*>/g, ""))]),
      )
      assert.deepEqual(informationFields, {
        Author: "Vinicius Teixeira",
        Context: "HTB Academy — Penetration Tester Job Role Path",
        "HTB Academy path completed": "December 2026.",
        Perspective: "Offensive Security & Defensive Engineering",
      })
      assert.match(information, /<time datetime="2026-12">December 2026\.<\/time>/i)
      assert(html.includes("Completing the HTB Academy Penetration Tester Job Role Path challenged me"))
      assert(html.includes("For me, the value of offensive security is not limited to understanding how systems can fail."))
      const svg = capture(html, /(<svg\b.*?<\/svg>)/s)
      const svgAttributes = attributes(capture(svg, /(<svg\b[^>]*>)/))
      assert.equal(svgAttributes.role, "img")
      assert(svg.includes(`<title id="${svgAttributes['aria-labelledby']}">`))
      assert(svg.includes(`<desc id="${svgAttributes['aria-describedby']}">`))
      assert(svg.includes("Illustrative service-identity access and monitoring architecture"))
      for (const label of ["Public-facing application", "Dedicated service identity", "Required application access", "Unrelated resources", "PROPOSED LEAST-PRIVILEGE SCOPE", "INTERNAL WORKLOAD ZONE"]) {
        assert(svg.includes(label), `Missing scenario diagram element: ${label}`)
      }
      assert(!svg.includes("INTERNAL TRUST ZONE"))
      for (const kind of ["required", "unnecessary", "monitoring"]) {
        assert(svg.includes(`reference-architecture__connection--${kind}`))
      }
      for (const label of ["Solid line:", "Dashed line:", "Dotted line:"]) assert(html.includes(label))
      const ownership = capture(html, /aria-labelledby="ownership-and-acceptance"[^>]*>(.*?)<\/section>/s)
      for (const role of ["Application Engineering", "IAM / Security Engineering", "Platform Engineering", "SRE", "SecOps"]) assert(ownership.includes(`<h3>${role}</h3>`))
      const criteria = capture(ownership, /class="case-study-checklist"[^>]*>(.*?)<\/ul>/s)
      assert.equal((criteria.match(/<li>/g) ?? []).length, 6)
      const rollout = capture(html, /<ol class="case-study-steps">(.*?)<\/ol>/s)
      assert.equal((rollout.match(/<li>/g) ?? []).length, 10)
      assert(rollout.includes("Emergency rollback must not automatically restore unsafe access"))
      const roadmap = capture(html, /<ol class="remediation-roadmap">(.*?)<\/ol>/s)
      assert.deepEqual([...roadmap.matchAll(/<h3><span>(.*?)<\/span>/g)].map((match) => match[1]), ["Preparation", "Immediate", "Near-term", "Continuous"])
      const ids = [...html.matchAll(/\bid="([^"]*)"/g)].map((match) => match[1])
      assert.equal(ids.length, new Set(ids).size, "Duplicate document or SVG IDs")
      for (const reference of svg.matchAll(/url\(#([^)]*)\)/g)) assert(ids.includes(reference[1]))
      assert(!/<(?:pre|code)\b|<img\b/i.test(html), "Unexpected commands, code blocks or screenshots in educational article")
    }

    for (const match of html.matchAll(/<(?:a|link|script|img)\b[^>]*>/g)) {
      const tag = attributes(match[0])
      const reference = tag.href ?? tag.src
      if (!reference) continue
      const url = new URL(reference, `${origin}${page.path}`)
      if (url.origin !== origin) continue
      const path = decodeURIComponent(url.pathname)
      const target = resolve(outDir, path.slice(1))
      const targetStat = await stat(target).catch(() => null)
      assert(targetStat, `Missing internal target ${reference} on ${page.path}`)
      const file = targetStat.isDirectory() ? resolve(target, "index.html") : target
      const content = await readFile(file)
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1))
        const ids = [...content.toString().matchAll(/\bid="([^"]*)"/g)].map((item) => item[1])
        assert(ids.includes(id), `Missing anchor ${reference} on ${page.path}`)
      }
      checkedLinks++
    }
  }

  await stat(resolve(outDir, ".nojekyll"))
  if (!includeDevelopment) {
    for (const file of files.filter((file) => /\.(html|js|xml)$/.test(file))) {
      const content = await readFile(file, "utf8")
      for (const path of developmentPaths.filter((path) => !paths.includes(path))) {
        const slug = path.split("/")[2]
        assert(!content.includes(slug), `Development content in production: ${file}`)
      }
      for (const draftText of [
        "Cloud Platform Modernization on GKE",
        "Development placeholder for a future production engineering case study",
        "Local development placeholder for a future GKE modernization case study",
        "Context, responsibilities, architecture decisions, migration safeguards and verified outcomes will be added after content review",
      ]) {
        assert(!content.includes(draftText), `Unpublished GKE content in production: ${file}`)
      }
      assert(!/Development (?:draft|placeholder)|Preview case study|Awaiting final editorial approval|editorial review pending|local preview only/i.test(content), `Development notice in production: ${file}`)
    }
  }

  console.log(
    `Validated ${pages.length} HTML documents, homepage identity/order/metrics, accessibility markup, text contrast, unique metadata, sitemap, social image and ${checkedLinks} internal references (${includeDevelopment ? "local development" : "production"}).`,
  )
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await verifySite(getSiteOptions())
}
