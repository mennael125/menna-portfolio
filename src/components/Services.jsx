import { services } from '../data/services';

export default function Services() {
  return (
    <section className="section-shell services-section" id="services" aria-labelledby="services-title">
      <div className="container site-container">
        <div className="section-heading" data-reveal>
          <h2 className="section-title" id="services-title">Services</h2>
        </div>
        <ul className="services-list" role="list" data-reveal>
          {services.map((service) => (
            <li className="service-item" key={service.title}>
              <i className={`bi ${service.icon}`} aria-hidden="true" />
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
