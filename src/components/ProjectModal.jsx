import { useEffect, useRef } from 'react';
import { LiveProjectLink, ProjectPreview } from './ProjectCard';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="project-dialog-content">
        <div className="project-dialog-header">
          <div>
            <p className="project-category">
              <span className="platform-label">{project.platform}</span>
              {project.category && <span>{project.category}</span>}
            </p>
            <h2 id="project-dialog-title">{project.name}</h2>
          </div>
          <button className="dialog-close" type="button" aria-label="Close project details" onClick={() => dialogRef.current.close()} autoFocus>
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        <div className={'dialog-previews' + (project.image && project.mobileImage ? ' has-mobile' : '')}>
          <ProjectPreview project={project} />
          {project.image && project.mobileImage && (
            <img
              className="project-mobile-image"
              src={import.meta.env.BASE_URL + project.mobileImage}
              alt={'Mobile screenshot of the linked ' + project.name + ' page'}
              width={project.mobileImageSize?.[0]}
              height={project.mobileImageSize?.[1]}
            />
          )}
        </div>
        <p className="dialog-description">{project.details || project.description}</p>
        {project.technologies?.length > 0 && <p><strong>Technologies</strong><br />{project.technologies.join(', ')}</p>}
        {project.contribution && <p><strong>My Contribution</strong><br />{project.contribution}</p>}
        <LiveProjectLink project={project} className="button button-primary" />
      </div>
    </dialog>
  );
}
