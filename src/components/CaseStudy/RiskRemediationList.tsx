import type { IllustrativeRisk } from "../../types/caseStudy"

interface RiskRemediationListProps {
  notice?: string
  risks: IllustrativeRisk[]
}

export function RiskRemediationList({ notice, risks }: RiskRemediationListProps) {
  return (
    <div>
      {notice && <p className="document-page__notice">{notice}</p>}
      <ul className="risk-remediation-list" role="list">
        {risks.map((risk) => (
          <li className="risk-remediation" key={risk.id}>
            <h3>{risk.title}</h3>
            <dl>
              <div>
                <dt>Potential business impact</dt>
                <dd>{risk.businessImpact}</dd>
              </div>
              <div>
                <dt>Recommended defensive control</dt>
                <dd>{risk.defensiveControl}</dd>
              </div>
              <div>
                <dt>Proposed validation criteria</dt>
                <dd>
                  <ul>
                    {risk.validationCriteria.map((criterion) => (
                      <li key={criterion}>{criterion}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
