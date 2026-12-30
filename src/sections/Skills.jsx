import { Title } from '../components/Scene'
import { useState } from 'react'
import { Store, PanelsTopLeft, CodeXml, PenTool, ChevronRight } from 'lucide-react'
import { capabilities } from '../data/skills'

const icons = [Store, PanelsTopLeft, PenTool, CodeXml]

export default function Skills() {
  const [selected, select] = useState(0)
  const category = capabilities[selected]
  return (
    <section className="block band" aria-labelledby="skills-title">
      <div className="shell">
        <Title id="skills">Services &amp; skills</Title>
        <div className="skill-matrix">
          <div className="skill-menu" role="group" aria-label="Service or skill category">
            {capabilities.map(({ name }, index) => {
              const Icon = icons[index]
              return (
                <button type="button" key={name} aria-pressed={index === selected}
                  onClick={() => select(index)} aria-controls="skill-details">
                  <Icon size={21} />{name}<ChevronRight size={17} />
                </button>
              )
            })}
          </div>
          <div id="skill-details" aria-live="polite">
            <dl className="skill-list" key={category.name}>
              {category.rows.map(([name, description]) => (
                <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
