import { profile } from '../data/profile';

const socialLinks = [
  { label: 'Email', href: 'mailto:' + profile.email, icon: 'envelope' },
  { label: 'WhatsApp', href: profile.whatsapp, icon: 'whatsapp', external: true },
  { label: 'Mostaql', href: profile.mostaql, icon: 'briefcase', external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin', external: true },
  { label: 'GitHub', href: profile.github, icon: 'github', external: true },
];

export default function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="home-title">
      <div className="container site-container hero-container">
        <div className="row align-items-center hero-row">
          <div className="col-lg-7">
            <div className="hero-copy">
              <p className="section-kicker hero-kicker">Hello, I’m</p>
              <h1 id="home-title">{profile.name}</h1>
              <p className="hero-role">{profile.title}</p>
              <p className="hero-subtitle">{profile.subtitle}</p>
              <p className="hero-intro">{profile.heroIntro || profile.summary}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View My Work</a>
                <a className="button button-outline" href={profile.cv} download>
                  <i className="bi bi-download" aria-hidden="true" /> Download CV
                </a>
                <a className="button button-subtle" href="#contact">Contact Me</a>
              </div>
            </div>
          </div>
          <div className="col-lg-5 hero-art-column">
            <div className="hero-art" aria-hidden="true">
              <div className="hero-art-grid" />
              <div className="hero-art-orbit" />
              <div className="hero-art-orbit hero-art-orbit-inner" />
              <div className="hero-art-axis hero-art-axis-x" />
              <div className="hero-art-axis hero-art-axis-y" />
              <span className="hero-art-corner corner-top-left" />
              <span className="hero-art-corner corner-top-right" />
              <span className="hero-art-corner corner-bottom-left" />
              <span className="hero-art-corner corner-bottom-right" />
              <span className="hero-art-type">{profile.initials}</span>
            </div>
          </div>
        </div>

        <div className="hero-meta">
          <div className="hero-socials" role="group" aria-label="Contact and professional profiles">
            {socialLinks.filter(({ href }) => href).map(({ label, href, icon, external }) => (
              <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <i className={'bi bi-' + icon} aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
          <span className="hero-location"><i className="bi bi-geo-alt" aria-hidden="true" /> Based in {profile.location}</span>
        </div>
      </div>
    </section>
  );
}
