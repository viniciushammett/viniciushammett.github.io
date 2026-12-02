import "./ArchitecturePanel.css"

const platform = [
  "CI/CD & GitOps",
  "Kubernetes",
  "Terraform",
]

const reliability = [
  "SLI / SLO",
  "Incident Response",
  "Observability",
]

const cloud = [
  "Azure",
  "GCP",
  "AWS",
]

const security = [
  "Security Gates",
  "IAM",
  "Hardening",
]

const lifecycle = ["Developer", "Secure Delivery", "Cloud Platform", "Production"]

export function ArchitecturePanel() {
  return (
    <aside
      className="architecture-panel"
      aria-label="Conceptual engineering system with security integrated throughout delivery"
    >
      <div className="architecture-panel__header">
        <span>ENGINEERING SYSTEM</span>

        <div className="architecture-panel__status">
          <span aria-hidden="true" />
          Conceptual model
        </div>
      </div>

      <ol className="architecture-panel__flow" role="list" aria-label="Delivery lifecycle">
        {lifecycle.map((stage, index) => (
          <li key={stage}>
            {index > 0 && (
              <span className="architecture-arrow" aria-hidden="true">↓</span>
            )}
            <div className={`architecture-node ${index === 1 ? "architecture-node--primary" : ""}`}>
              {stage}
            </div>
          </li>
        ))}
      </ol>

      <div className="architecture-panel__grid">
        <div>
          <span className="architecture-panel__label">
            PLATFORM
          </span>

          {platform.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div>
          <span className="architecture-panel__label">
            RELIABILITY
          </span>

          {reliability.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div>
          <span className="architecture-panel__label">
            CLOUD
          </span>

          {cloud.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div>
          <span className="architecture-panel__label">SECURITY</span>
          {security.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </aside>
  )
}
