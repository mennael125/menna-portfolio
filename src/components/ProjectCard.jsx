export function ProjectPreview({ project }) {
  const { name, platform, image, imageSize, mobileImage, mobileImageSize } = project;
  const screenshot = image || mobileImage;
  const [width, height] = (image ? imageSize : mobileImageSize) || [];

  return (
    <div className="project-preview">
      {screenshot ? (
        <img
          className="project-image"
          src={import.meta.env.BASE_URL + screenshot}
          alt={'Screenshot of the linked ' + name + ' page'}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-art">
          <div className="project-art-caption"><i className="bi bi-window" aria-hidden="true" /> {platform}</div>
          <span className="project-art-name">{name}</span>
          <span className="project-art-status">Screenshot unavailable</span>
        </div>
      )}
    </div>
  );
}

export function LiveProjectLink({ project, className = 'text-link' }) {
  return (
    <a className={className} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={'View live project for ' + project.name + ' (opens in a new tab)'}>
      View Live Project <i className="bi bi-window" aria-hidden="true" />
    </a>
  );
}

export default function ProjectCard({ project, featured, onShowDetails }) {
  const hasDetails = project.details || project.contribution || project.technologies?.length > 0 || (project.image && project.mobileImage);

  return (
    <article className={'project-card' + (featured ? ' project-card-featured' : '')}>
      <ProjectPreview project={project} />
      <div className="project-card-content">
        <p className="project-category"><span className="platform-label">{project.platform}</span>{project.category && <span>{project.category}</span>}</p>
        <h4>{project.name}</h4>
        <p className="project-description">{project.description}</p>
        <div className="project-actions">
          <LiveProjectLink project={project} />
          {hasDetails && (
            <button
              className="project-details-link"
              type="button"
              aria-haspopup="dialog"
              aria-label={'View details for ' + project.name}
              onClick={(event) => onShowDetails(project, event.currentTarget)}
            >
              View Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
