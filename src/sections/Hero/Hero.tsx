import { ArchitecturePanel } from "../../components/ArchitecturePanel/ArchitecturePanel"
import { Button } from "../../components/Button/Button"
import { links } from "../../config/links"
import { professionalIdentity } from "../../config/site"
import "./Hero.css"

export function Hero() {
  return (
    <section
      id="top"
      className="hero container"
      aria-labelledby="hero-title"
    >
      <div className="hero__copy">
        <p className="hero__name">{professionalIdentity.name}</p>

        <h1 id="hero-title">
          Principal
          <br />
          <span>DevSecOps</span> Engineer
        </h1>

        <p className="hero__headline">
          {professionalIdentity.supportingHeadline}
        </p>
        <p className="hero__description">
          {professionalIdentity.summary}
        </p>

        <div className="hero__actions">
          <Button href="#projects">
            View Engineering Work
          </Button>

          <Button
            href={links.linkedin}
            variant="secondary"
            external
          >
            LinkedIn
          </Button>

          <Button
            href={links.github}
            variant="secondary"
            external
          >
            GitHub
          </Button>
        </div>

        <div className="hero__availability">
          <span
            className="hero__status-dot"
            aria-hidden="true"
          />

          Available for new opportunities
        </div>
      </div>

      <ArchitecturePanel />
    </section>
  )
}
