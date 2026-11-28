import { experience } from '../data/experience';

export default function Experience() {
  return (
    <section className="section-shell experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container site-container">
        <div className="row experience-layout align-items-start">
          <div className="col-lg-4 section-heading" data-reveal>
            <h2 className="section-title" id="experience-title">Professional Experience</h2>
          </div>
          <div className="col-lg-8" data-reveal>
            <ol className="experience-timeline" role="list">
              {experience.map((job) => (
                <li className="timeline-entry" key={job.company}>
                  <article>
                    <div className="timeline-meta">
                      <span>{job.start} – {job.end}</span>
                      {job.type && <span className="timeline-type">{job.type}</span>}
                    </div>
                    <h3>{job.title}</h3>
                    <p className="timeline-company">{job.company}</p>
                    <ul className="timeline-responsibilities">
                      {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    {job.note && <p className="timeline-note">{job.note}</p>}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
