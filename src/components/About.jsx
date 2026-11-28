import { profile } from '../data/profile';

export default function About() {
  return (
    <section className="section-shell about-section" id="about" aria-labelledby="about-title">
      <div className="container site-container">
        <div className="row about-layout align-items-start">
          <div className="col-lg-5 section-heading" data-reveal>
            <p className="section-kicker">About me</p>
            <h2 className="section-title" id="about-title">How I build for the web</h2>
            <dl className="about-facts">
              <div>
                <dt><i className="bi bi-geo-alt" aria-hidden="true" /> Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt><i className="bi bi-briefcase" aria-hidden="true" /> Experience</dt>
                <dd>{profile.yearsExperience} years</dd>
              </div>
              <div>
                <dt><i className="bi bi-mortarboard" aria-hidden="true" /> Education</dt>
                <dd>{profile.education.name}, {profile.education.year}</dd>
              </div>
            </dl>
          </div>
          <div className="col-lg-7 about-copy" data-reveal>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link" href={profile.cv} download>
              <i className="bi bi-download" aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
