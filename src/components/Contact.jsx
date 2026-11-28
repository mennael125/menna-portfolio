import { useState } from 'react';
import { profile } from '../data/profile';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    const activeElement = document.activeElement;

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email copied.');
    } catch {
      const address = document.createElement('textarea');
      address.value = profile.email;
      address.readOnly = true;
      address.className = 'copy-helper';
      address.tabIndex = -1;
      address.setAttribute('aria-label', 'Email address to copy');
      document.body.appendChild(address);
      address.select();

      try {
        const copied = document.execCommand('copy');
        setCopyStatus(copied ? 'Email copied.' : 'Select the email address to copy it.');
      } catch {
        setCopyStatus('Select the email address to copy it.');
      } finally {
        address.remove();
        activeElement?.focus({ preventScroll: true });
      }
    }
  }

  return (
    <section className="section-shell contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container site-container">
        <div className="contact-panel" data-reveal>
          <div className="row contact-layout align-items-start">
            <div className="col-lg-7">
              <p className="section-kicker">Contact</p>
              <h2 className="section-title" id="contact-title">Let’s Work Together</h2>
              <p className="section-intro">
                I’m open to new opportunities, collaborations, and interesting web development projects.
                Feel free to get in touch.
              </p>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${profile.email}`}>
                  <i className="bi bi-envelope" aria-hidden="true" /> Send Email
                </a>
                <a className="button button-outline" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-whatsapp" aria-hidden="true" /> Contact on WhatsApp
                </a>
                <button className="button button-outline" type="button" onClick={copyEmail}>
                  <i className="bi bi-copy" aria-hidden="true" /> Copy Email
                </button>
                <a className="button button-outline" href={profile.cv} download>
                  <i className="bi bi-download" aria-hidden="true" /> Download CV
                </a>
              </div>
              <p className="copy-status" role="status">{copyStatus}</p>
            </div>
            <div className="col-lg-5">
              <dl className="contact-info">
                <div>
                  <dt><i className="bi bi-envelope" aria-hidden="true" /> Email</dt>
                  <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
                </div>
                <div>
                  <dt><i className="bi bi-telephone" aria-hidden="true" /> Phone</dt>
                  <dd><a href={profile.phoneHref}>{profile.phone}</a></dd>
                </div>
                <div>
                  <dt><i className="bi bi-briefcase" aria-hidden="true" /> Freelance</dt>
                  <dd><a href={profile.mostaql} target="_blank" rel="noopener noreferrer">Mostaql</a></dd>
                </div>
                <div>
                  <dt><i className="bi bi-geo-alt" aria-hidden="true" /> Location</dt>
                  <dd>{profile.location}</dd>
                </div>
                {profile.linkedin && (
                  <div>
                    <dt><i className="bi bi-linkedin" aria-hidden="true" /> LinkedIn</dt>
                    <dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">View profile</a></dd>
                  </div>
                )}
                {profile.github && (
                  <div>
                    <dt><i className="bi bi-github" aria-hidden="true" /> GitHub</dt>
                    <dd><a href={profile.github} target="_blank" rel="noopener noreferrer">View profile</a></dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
