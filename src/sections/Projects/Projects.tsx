import { SectionHeader } from "../../components/SectionHeader/SectionHeader"
import { projects } from "../../data/projects"
import { routes } from "../../routes"
import { CaseStudyCard } from "./CaseStudyCard"
import { ProjectCard } from "./ProjectCard"
import "./Projects.css"

export function Projects() {
  const caseStudyRoutes = routes.filter((route) => route.kind === "case-study")

  return (
    <section
      id="projects"
      className="section section--bordered"
    >
      <div className="container">
        <SectionHeader
          label="ENGINEERING WORK"
          title={caseStudyRoutes.length ? "Featured case studies." : "Selected projects."}
        />

        {caseStudyRoutes.length > 0 && (
          <>
            <div className="projects projects--case-studies">
              {caseStudyRoutes.map((route) => (
                <CaseStudyCard
                  key={route.path}
                  caseStudy={route.caseStudy}
                  href={route.path}
                />
              ))}
            </div>
            <p className="projects__intro">Additional engineering projects</p>
          </>
        )}

        <div className="projects">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
