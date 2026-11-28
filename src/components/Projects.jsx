import { useRef, useState } from 'react';
import { platforms, projectNotes, projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const allProjects = 'All Projects';
const filters = [allProjects, ...platforms];
const featuredProjects = projects.filter((project) => project.featured);

export default function Projects() {
  const [filter, setFilter] = useState(allProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const detailsTrigger = useRef(null);
  const filteredProjects = projects.filter((project) => filter === allProjects || project.platform === filter);

  function showDetails(project, trigger) {
    detailsTrigger.current = trigger;
    setSelectedProject(project);
  }

  function closeDetails() {
    setSelectedProject(null);
    detailsTrigger.current?.focus();
  }

  return (
    <section id="projects" className="section-shell projects-section" aria-labelledby="projects-title">
      <div className="container site-container">
        <div className="section-heading projects-heading" data-reveal>
          <div>
            <p className="section-kicker">Portfolio</p>
            <h2 className="section-title" id="projects-title">Selected Projects<span aria-hidden="true">.</span></h2>
          </div>
          <p className="section-intro">{projectNotes.introduction}</p>
        </div>

        {featuredProjects.length > 0 && (
          <section className="featured-projects" aria-labelledby="featured-title">
            <h3 className="project-group-title" id="featured-title">Featured Projects</h3>
            <div className="featured-grid" data-reveal>
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} featured onShowDetails={showDetails} />
              ))}
            </div>
          </section>
        )}

        <div className="project-list-header">
          <h3 className="project-group-title" id="all-projects-title">All Selected Projects</h3>
          <div className="project-filters" role="group" aria-label="Filter projects by platform">
            {filters.map((platform) => (
              <button
                key={platform}
                type="button"
                className="filter-button"
                aria-controls="project-grid"
                aria-pressed={filter === platform}
                onClick={() => setFilter(platform)}
              >
                {platform} <span>{projects.filter((project) => platform === allProjects || project.platform === platform).length}</span>
              </button>
            ))}
          </div>
          <p className="visually-hidden" role="status">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} shown</p>
        </div>

        <div className="project-grid" id="project-grid" role="region" aria-labelledby="all-projects-title">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onShowDetails={showDetails} />
          ))}
          {filteredProjects.length === 0 && <p>No projects in this category yet.</p>}
        </div>

        <p className="projects-note">
          <i className="bi bi-info-circle" aria-hidden="true" />
          <span>{projectNotes.selection} {projectNotes.liveSites}</span>
        </p>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={closeDetails} />}
    </section>
  );
}
