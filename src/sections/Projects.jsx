import { media } from '../data/media'
import { Title } from '../components/Scene'
import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Monitor, Smartphone } from 'lucide-react'
import { credits, filters, projects, projectsByFilter } from '../data/projects'
import Modal from '../components/Modal'

const pageSize = 6
const devices = { Desktop: Monitor, Mobile: Smartphone }

function screenshot(id, device = 'Desktop') {
  return media('/images/projects/' + id + '-' + device.toLowerCase() + '.webp')
}

function ProjectPreview({ project, onDismiss }) {
  const [device, setDevice] = useState('Desktop')
  return (
    <Modal title={project.name} onDismiss={onDismiss}>
      <div className="preview-options">
        <span className="tag">{project.platform}</span>
        <div role="group" aria-label="Preview size" className="devices">
          {Object.entries(devices).map(([label, Icon]) => (
            <button key={label} type="button" aria-pressed={device === label} onClick={() => setDevice(label)}>
              <Icon size={15} />{label}
            </button>
          ))}
        </div>
      </div>
      <div className="preview-stage" data-device={device}>
        <img key={device} src={screenshot(project.id, device)} alt={project.name + ' on ' + device.toLowerCase()} />
      </div>
      {project.description && <p className="modal-copy">{project.description}</p>}
      {!!project.pages && (
        <div className="page-links">
          {project.pages.map(([name, url]) =>
            <a key={url} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={14} /></a>)}
        </div>
      )}
      <a className="button primary visit" href={project.url} target="_blank" rel="noreferrer">
        Visit website <ArrowUpRight size={17} />
      </a>
    </Modal>
  )
}

function ClientDirectory({ onSelect }) {
  return (
    <div className="credits">
      <details className="panel">
        <summary>
          <span>Brands &amp; stores <small>{credits.length}</small></span>
          <ChevronDown size={18} />
        </summary>
        <ul>
          {credits.map(name => {
            const match = projects.find(project => project.name === name)
            return (
              <li key={name}>
                {match ? <button type="button" onClick={() => onSelect(match)} aria-haspopup="dialog">
                  {name} <ArrowUpRight size={15} />
                </button> : name}
              </li>
            )
          })}
        </ul>
      </details>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, select] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const results = projectsByFilter(filter)
  const visible = expanded || filter !== 'All' ? results : results.slice(0, pageSize)

  function toggleAll() {
    setExpanded(!expanded)
    if (expanded) requestAnimationFrame(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById('projects').scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
    })
  }

  return (
    <section className="block" aria-labelledby="projects-title">
      <div className="shell">
        <div className="projects-heading">
          <Title id="projects">Selected projects</Title>
          <div className="filters" role="group" aria-label="Filter projects">
            {Object.keys(filters).map(name => (
              <button key={name} type="button" aria-pressed={name === filter} onClick={() => {
                setFilter(name)
                setExpanded(false)
              }}>{name}</button>
            ))}
          </div>
        </div>
        <span className="sr-only" role="status">Showing {visible.length} of {results.length} projects in {filter}</span>
        <div className="row g-4 gallery" key={filter}>
          {visible.map((project, i) => (
            <div key={project.id} className="col-12 col-sm-6 col-lg-4">
              <button type="button" className="panel project-card" aria-haspopup="dialog" onClick={() => select(project)}
                style={{ '--delay': Math.min(5, i % pageSize) * 40 + 'ms' }}>
                <span className="project-shot">
                  <img src={screenshot(project.id)} loading="lazy" decoding="async" alt="" width="1170" height="750" />
                </span>
                <span className="project-caption">
                  <span><strong>{project.name}</strong><span>{[project.platform, project.category].filter(Boolean).join(' · ')}</span></span>
                  <ArrowUpRight size={20} />
                </span>
              </button>
            </div>
          ))}
        </div>
        {filter === 'All' && (
          <>
            <button className="button secondary expand-projects" type="button" onClick={toggleAll} aria-expanded={expanded}>
              {expanded ? 'Show fewer projects' : 'View all ' + results.length + ' projects'} <ChevronDown size={17} />
            </button>
            <ClientDirectory onSelect={select} />
          </>
        )}
      </div>
      {selected && <ProjectPreview project={selected} onDismiss={() => select(null)} />}
    </section>
  )
}
