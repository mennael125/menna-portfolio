import { useRef, useState } from 'react';
import { certificates } from '../data/certificates';
import { profile } from '../data/profile';

export default function Certificates() {
  const dialog = useRef(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  function openPreview(certificate) {
    setSelectedCertificate(certificate);
    dialog.current.showModal();
  }

  return (
    <section className="section-shell certificates-section" id="certificates" aria-labelledby="certificates-title">
      <div className="container site-container">
        <div className="section-heading" data-reveal>
          <h2 className="section-title" id="certificates-title">Certificates &amp; Achievements</h2>
        </div>

        {certificates.map((certificate) => (
          <article className={certificate.preview ? 'certificate-record' : 'certificate-record certificate-text-only'} key={certificate.title} data-reveal>
            {certificate.preview && (
              <button
                type="button"
                className="certificate-thumbnail"
                aria-label={`Preview ${certificate.title} certificate`}
                onClick={() => openPreview(certificate)}
              >
                <img
                  src={certificate.preview}
                  alt={`${certificate.name || 'Certificate'} awarded to ${profile.name}`}
                  width="1160"
                  height="821"
                  loading="lazy"
                />
                <span aria-hidden="true"><i className="bi bi-arrows-fullscreen" /></span>
              </button>
            )}
            <div className="certificate-details">
              <p className="certificate-date">
                {certificate.name && <span>{certificate.name} · </span>}
                <time dateTime={certificate.dateTime}>{certificate.date}</time>
              </p>
              <h3>{certificate.title}</h3>
              <p className="certificate-result">{certificate.distinction} <span>·</span> {certificate.participation}</p>
              <dl className="certificate-facts">
                <div>
                  <dt>Organization</dt>
                  <dd>{certificate.organization}</dd>
                </div>
                <div>
                  <dt>Represented</dt>
                  <dd>{certificate.institution}</dd>
                </div>
              </dl>
              {certificate.description && <p className="certificate-description">{certificate.description}</p>}
              {certificate.tags?.length > 0 && (
                <ul className="certificate-topics" role="list">
                  {certificate.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              )}
              {certificate.file && (
                <a className="text-link" href={certificate.file} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-file-earmark-pdf" aria-hidden="true" /> View Certificate (PDF)
                </a>
              )}
            </div>
          </article>
        ))}

        <dialog
          ref={dialog}
          className="certificate-dialog"
          aria-labelledby="certificate-preview-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current.close();
          }}
        >
          <div className="certificate-dialog-content">
            <div className="certificate-dialog-header">
              <h3 id="certificate-preview-title">{selectedCertificate?.title || 'Certificate preview'}</h3>
              <button type="button" className="certificate-close" aria-label="Close certificate preview" onClick={() => dialog.current.close()}>
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>
            {selectedCertificate && (
              <img
                src={selectedCertificate.preview}
                alt={`${selectedCertificate.name || 'Certificate'} awarded to ${profile.name}`}
                width="1160"
                height="821"
              />
            )}
            {selectedCertificate?.file && (
              <a className="text-link" href={selectedCertificate.file} target="_blank" rel="noopener noreferrer">
                <i className="bi bi-file-earmark-pdf" aria-hidden="true" /> Open original PDF
              </a>
            )}
          </div>
        </dialog>
      </div>
    </section>
  );
}
