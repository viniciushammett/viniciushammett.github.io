import { fileURLToPath } from "node:url"
import { resolve } from "node:path"

/** @returns {{ root: string, includeDevelopment: boolean, mode: string, outDir: string, serverDir: string }} */
export function getSiteOptions(args = process.argv.slice(2)) {
  if (args.some((argument) => argument !== "--include-development")) {
    throw new Error("Only --include-development is supported")
  }

  const root = fileURLToPath(new URL("../", import.meta.url))
  const includeDevelopment = args.includes("--include-development")
  const mode = includeDevelopment ? "development-preview" : "production"

  return {
    root,
    includeDevelopment,
    mode,
    outDir: resolve(root, includeDevelopment ? "dist-local" : "dist"),
    serverDir: resolve(root, "dist-ssr", mode),
  }
}
