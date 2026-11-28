import { profile } from '../data/profile';

export default function Freelance() {
  return (
    <section className="section-shell freelance-section" id="freelance" aria-labelledby="freelance-title">
      <div className="container site-container">
        <div className="freelance-panel" data-reveal>
          <span className="freelance-icon" aria-hidden="true"><i className="bi bi-briefcase" /></span>
          <div className="freelance-copy">
            <h2 id="freelance-title">{profile.freelance.title}</h2>
            <p>{profile.freelance.description}</p>
          </div>
          <a className="button button-outline" href={profile.mostaql} target="_blank" rel="noopener noreferrer">
            View My Mostaql Profile
          </a>
        </div>
      </div>
    </section>
  );
}
