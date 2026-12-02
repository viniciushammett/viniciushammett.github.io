import { SectionHeader } from "../../components/SectionHeader/SectionHeader"
import { Tag } from "../../components/Tag/Tag"
import { experience } from "../../data/experience"
import "./Experience.css"

export function Experience() {
  return (
    <section
      id="experience"
      className="experience-section section--bordered"
    >
      <div className="container">
        <SectionHeader
          label="EXPERIENCE"
          title="Leading engineering across cloud, reliability and security."
        />

        <div className="experience-list">
          {experience.map((item) => (
            <article
              className="experience-item"
              key={item.id}
            >
              <div className="experience-item__meta">
                <span>{item.category}</span>
                <span>{item.id}</span>
              </div>

              <div className="experience-item__content">
                <h3>{item.role}</h3>

                {(item.company || item.period || item.workArrangement) && (
                  <dl className="experience-item__employment" aria-label="Employment details">
                    {item.company && (
                      <div>
                        <dt>Company</dt>
                        <dd className="experience-item__company">{item.company}</dd>
                      </div>
                    )}
                    {item.period && (
                      <div>
                        <dt>Period</dt>
                        <dd>
                          <time dateTime={item.period.start.dateTime}>{item.period.start.label}</time>
                          {" – "}
                          <time dateTime={item.period.end.dateTime}>{item.period.end.label}</time>
                        </dd>
                      </div>
                    )}
                    {item.workArrangement && (
                      <div><dt>Work arrangement</dt><dd>{item.workArrangement}</dd></div>
                    )}
                  </dl>
                )}

                {item.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <div className="experience-item__tags">
                  {item.highlights.map((highlight) => (
                    <Tag key={highlight}>
                      {highlight}
                    </Tag>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
