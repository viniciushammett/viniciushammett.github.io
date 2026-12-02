import { SectionHeader } from "../../components/SectionHeader/SectionHeader"
import "./About.css"

export function About() {
  return (
    <section
      id="about"
      className="section section--bordered"
    >
      <div className="container">
        <SectionHeader
          label="ABOUT"
          title="Cloud, reliability & security."
        />

        <div className="about">
          <p className="about__lead">
            My work connects Cloud, Site Reliability Engineering,
            Platform Engineering and cybersecurity.
          </p>

          <div className="about__copy">
            <p>
              My background spans infrastructure engineering, cloud
              operations, observability, incident response, automation
              and technical leadership across critical environments.
            </p>

            <p>
              I approach security as part of system design and operation,
              alongside reliability, automation and developer experience.
              The goal is to reduce operational complexity and give teams
              safer, more repeatable paths to production.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
