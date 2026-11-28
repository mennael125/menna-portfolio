import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-mark" href="#home" aria-label={`${profile.name}, home`}>{profile.initials}</a>
            <div>
              <p>{profile.name}</p>
              <span>{profile.title}</span>
            </div>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-socials" role="group" aria-label="Contact links">
            <a href={`mailto:${profile.email}`} aria-label="Email"><i className="bi bi-envelope" aria-hidden="true" /></a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="bi bi-whatsapp" aria-hidden="true" />
            </a>
            <a href={profile.mostaql} target="_blank" rel="noopener noreferrer" aria-label="Mostaql">
              <i className="bi bi-briefcase" aria-hidden="true" />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="bi bi-linkedin" aria-hidden="true" />
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="bi bi-github" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home">Back to Top</a>
        </div>
      </div>
    </footer>
  );
}
