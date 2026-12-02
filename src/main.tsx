import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import App from "./App"
import { resolveRoute } from "./routes"

import "./styles/tokens.css"
import "./styles/global.css"
import "./styles/utilities.css"

const root = document.getElementById("root")

if (!root) {
  throw new Error("Root element not found")
}

const app = (
  <StrictMode>
    <App route={resolveRoute(window.location.pathname)} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
