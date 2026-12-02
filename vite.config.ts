import { readFile, stat } from "node:fs/promises"
import { resolve } from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import type { Plugin } from "vite"
import type { StaticRenderer } from "./src/types/site.ts"

function portfolioDocuments(): Plugin {
  return {
    name: "portfolio-documents",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (
          !["GET", "HEAD"].includes(request.method ?? "") ||
          !request.headers.accept?.includes("text/html")
        ) {
          next()
          return
        }

        try {
          const url = new URL(request.url ?? "/", "http://localhost")
          const template = await server.transformIndexHtml(
            request.url ?? "/",
            await readFile(new URL("./index.html", import.meta.url), "utf8"),
          )
          const renderer = (await server.ssrLoadModule(
            "/src/entry-server.tsx",
          )) as StaticRenderer
          const { html, status } = renderer.renderDocument(template, url.pathname)
          response.statusCode = status
          response.setHeader("Content-Type", "text/html; charset=utf-8")
          response.end(request.method === "HEAD" ? undefined : html)
        } catch (error) {
          if (error instanceof Error) server.ssrFixStacktrace(error)
          next(error)
        }
      })
    },
    configurePreviewServer(server) {
      // Vite's MPA preview ends missing paths with an empty 404 response.
      // Run after static-file resolution, while leaving valid HTML to Vite.
      return () => {
        server.middlewares.use(async (request, response, next) => {
          if (
            !["GET", "HEAD"].includes(request.method ?? "") ||
            !request.headers.accept?.includes("text/html")
          ) {
            next()
            return
          }

          try {
            const outDir = resolve(server.config.root, server.config.build.outDir)
            const url = new URL(request.url ?? "/", "http://localhost")
            const target = resolve(outDir, `.${url.pathname}`)
            const existingFile = await stat(target).then((file) => file.isFile()).catch(() => false)
            if (existingFile) {
              next()
              return
            }
            const html = await readFile(resolve(outDir, "404.html"), "utf8")
            response.statusCode = 404
            response.setHeader("Content-Type", "text/html; charset=utf-8")
            response.end(request.method === "HEAD" ? undefined : html)
          } catch (error) {
            next(error)
          }
        })
      }
    },
  }
}

export default defineConfig({
  base: "/",
  appType: "mpa",
  plugins: [react(), portfolioDocuments()],
})
