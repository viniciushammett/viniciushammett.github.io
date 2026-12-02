import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "vite"
import { getSiteOptions } from "./site-options.mjs"
import { verifySite } from "./verify-site.mjs"

const options = getSiteOptions()
const { root, mode, outDir, serverDir } = options

await build({ root, mode, build: { outDir, emptyOutDir: true } })
await build({
  root,
  mode,
  build: {
    ssr: "src/entry-server.tsx",
    outDir: serverDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

/** @type {import('../src/types/site.ts').StaticRenderer} */
const renderer = await import(pathToFileURL(resolve(serverDir, "entry-server.js")).href)
const template = await readFile(resolve(outDir, "index.html"), "utf8")

for (const page of renderer.getStaticPages()) {
  const target = resolve(outDir, page.file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, renderer.renderDocument(template, page.path).html)
}

await writeFile(resolve(outDir, "sitemap.xml"), renderer.renderSitemap())
await verifySite(options)
console.log(`Static site built in ${outDir}`)
