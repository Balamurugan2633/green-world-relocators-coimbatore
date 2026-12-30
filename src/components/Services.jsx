import { services } from '../content.js';
import Icon from './Icon.jsx';
import Photo from './Photo.jsx';

export default function Services({ startEnquiry }) {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Our services</p>
          <h2>Moving Services in Coimbatore</h2>
          <p>Choose the type of shifting assistance you need. Our team can discuss the scope, availability and quotation based on your requirements.</p>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li key={s.title} className="service">
              <Photo name={s.image} alt={s.alt} sizes="(min-width: 960px) 50vw, (min-width: 620px) 50vw, 100vw" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a className="text-link" href="#enquiry" aria-label={`Enquire about ${s.title}`} onClick={(e) => { e.preventDefault(); startEnquiry({ shifting: s.shifting }); }}>
                Enquire <Icon name="arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
