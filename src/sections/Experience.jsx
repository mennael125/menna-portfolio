import { Title } from '../components/Scene'
import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { experience } from '../data/experience'

function Role({ entry, index }) {
  const [expanded, setExpanded] = useState(index === 1)
  const { company, role, dates, description, url } = entry
  return (
    <li className={expanded ? 'expanded' : undefined}>
      <p className="dates">{dates}</p>
      <div className="job">
        <h3>
          <button type="button" aria-expanded={expanded} aria-controls={'role-' + index}
            onClick={() => setExpanded(!expanded)}>
            <span>{company}<small>{role}</small></span>
            {expanded ? <Minus size={20} /> : <Plus size={20} />}
          </button>
        </h3>
        <div className="job-description" id={'role-' + index} hidden={!expanded}>
          <p>{description}</p>
          {url && <a className="link" href={url} target="_blank" rel="noreferrer">
            {company.includes('Mostaql') ? 'Client reviews' : 'Company website'} <ArrowUpRight size={16} />
          </a>}
        </div>
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section className="block band" aria-labelledby="experience-title">
      <div className="shell">
        <Title id="experience">Experience</Title>
        <ol className="timeline">
          {experience.map((entry, index) => <Role key={entry.company} entry={entry} index={index} />)}
        </ol>
      </div>
    </section>
  )
}
