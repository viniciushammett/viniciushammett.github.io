import type { ReferenceArchitecture } from "../../types/caseStudy"

interface ReferenceArchitectureFigureProps {
  diagram: ReferenceArchitecture
}

export function ReferenceArchitectureFigure({ diagram }: ReferenceArchitectureFigureProps) {
  const titleId = `${diagram.id}-title`
  const descriptionId = `${diagram.id}-description`
  const arrowId = `${diagram.id}-arrow`

  return (
    <figure className="reference-architecture">
      <p className="reference-architecture__hint">
        On smaller screens, scroll the diagram horizontally or read the description below.
      </p>
      <div
        className="reference-architecture__viewport"
        role="region"
        aria-label={`${diagram.title} — horizontally scrollable diagram`}
        tabIndex={0}
      >
        <svg
          className="reference-architecture__svg"
          viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          role="img"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
        >
          <title id={titleId}>{diagram.title}</title>
          <desc id={descriptionId}>{diagram.description}</desc>
          <defs>
            <marker
              id={arrowId}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" className="reference-architecture__arrow" />
            </marker>
          </defs>
          {diagram.boundaries.map((boundary) => (
            <g key={boundary.id}>
              <rect
                className="reference-architecture__boundary"
                x={boundary.x}
                y={boundary.y}
                width={boundary.width}
                height={boundary.height}
                rx="12"
              />
              <text
                className="reference-architecture__zone-label"
                x={boundary.x + 16}
                y={boundary.y + 28}
              >
                {boundary.label}
              </text>
            </g>
          ))}
          {diagram.connections.map((connection) => (
            <g key={connection.id}>
              <path
                className={`reference-architecture__connection reference-architecture__connection--${connection.kind ?? "required"}`}
                d={connection.path}
                markerEnd={`url(#${arrowId})`}
              />
              {connection.label && (
                <text
                  className="reference-architecture__connection-label"
                  x={connection.label.x}
                  y={connection.label.y}
                  textAnchor="middle"
                >
                  {connection.label.text}
                </text>
              )}
            </g>
          ))}
          {diagram.nodes.map((node) => (
            <g key={node.id}>
              <rect
                className={`reference-architecture__node ${node.emphasis ? "reference-architecture__node--emphasis" : ""}`}
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx="10"
              />
              {node.labels.map((label, index) => (
                <text
                  key={label}
                  className="reference-architecture__node-label"
                  x={node.x + node.width / 2}
                  y={node.y + 26 + index * 22}
                  textAnchor="middle"
                >
                  {label}
                </text>
              ))}
              {node.details.map((detail, index) => (
                <text
                  key={detail}
                  className="reference-architecture__node-detail"
                  x={node.x + node.width / 2}
                  y={node.y + 30 + node.labels.length * 22 + index * 20}
                  textAnchor="middle"
                >
                  {detail}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      {diagram.legend && (
        <ul className="reference-architecture__legend" role="list">
          {diagram.legend.map((item) => (
            <li key={item.kind}>
              <span
                aria-hidden="true"
                className={`reference-architecture__legend-line reference-architecture__legend-line--${item.kind}`}
              />
              {item.text}
            </li>
          ))}
        </ul>
      )}
      <figcaption>{diagram.caption}</figcaption>
      <p>{diagram.description}</p>
    </figure>
  )
}
