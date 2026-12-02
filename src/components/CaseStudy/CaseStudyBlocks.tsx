import type { CaseStudyBlock } from "../../types/caseStudy"
import { ReferenceArchitectureFigure } from "./ReferenceArchitectureFigure"
import { RiskRemediationList } from "./RiskRemediationList"
import "./CaseStudy.css"

interface CaseStudyBlocksProps {
  blocks: CaseStudyBlock[]
}

export function CaseStudyBlocks({ blocks }: CaseStudyBlocksProps) {
  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`
    switch (block.type) {
      case "topics":
        return (
          <ul className="case-study-topics" role="list" key={key}>
            {block.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        )
      case "reference-architecture":
        return <ReferenceArchitectureFigure key={key} diagram={block.diagram} />
      case "risks":
        return <RiskRemediationList key={key} notice={block.notice} risks={block.items} />
      case "checklist":
        return (
          <div className="case-study-checklist" key={key}>
            <h3>{block.title}</h3>
            <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )
      case "steps":
        return (
          <ol className="case-study-steps" key={key}>
            {block.items.map((item) => (
              <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>
            ))}
          </ol>
        )
      case "roadmap":
        return (
          <ol className="remediation-roadmap" key={key}>
            {block.items.map((item) => (
              <li key={item.priority}>
                <h3><span>{item.priority}</span> — {item.title}</h3>
                <ul>
                  {item.recommendations.map((recommendation) => (
                    <li key={recommendation}>{recommendation}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )
    }
  })
}
