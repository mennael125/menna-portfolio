import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <section className="section-shell skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container site-container">
        <div className="section-heading" data-reveal>
          <h2 className="section-title" id="skills-title">Technical Skills</h2>
          <p className="section-intro">
            Platforms, technologies, and tools from my web development work and earlier mobile development experience.
          </p>
        </div>
        <div className="skills-list" data-reveal>
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3><i className={`bi ${group.icon}`} aria-hidden="true" /> {group.title}</h3>
              <ul className="skills-items" role="list">
                {group.items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
