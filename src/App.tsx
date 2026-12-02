import { ApplicationLayout } from "./components/ApplicationLayout/ApplicationLayout"
import { CaseStudyPage } from "./pages/CaseStudyPage"
import { HomePage } from "./pages/HomePage"
import { NotFoundPage } from "./pages/NotFoundPage"
import type { Route } from "./types/site"

interface AppProps {
  route: Route
}

function App({ route }: AppProps) {
  return (
    <ApplicationLayout>
      {route.kind === "home" && <HomePage />}
      {route.kind === "case-study" && (
        <CaseStudyPage caseStudy={route.caseStudy} />
      )}
      {route.kind === "not-found" && <NotFoundPage />}
    </ApplicationLayout>
  )
}

export default App
