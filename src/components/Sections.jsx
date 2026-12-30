import logo from '../assets/img/logo-white.png';
import { areas, business, estimateChecklist, faqs, greeting, navLinks, quotationFactors, reasons, services, steps, telLink, whatsappLink } from '../content.js';
import ContactButtons from './ContactButtons.jsx';
import Icon from './Icon.jsx';
import Photo from './Photo.jsx';

const toEnquiry = (startEnquiry) => (e) => {
  e.preventDefault();
  startEnquiry({});
};

export function Intro() {
  return (
    <section className="section intro">
      <div className="wrap intro-grid">
        <div>
          <p className="eyebrow">A more organized move</p>
          <h2>Looking for Reliable Packers and Movers in Coimbatore?</h2>
          <p>Every move is different. A family shifting from an apartment may need help with furniture and appliances, while an office relocation may involve workstations, computers and documents. The first step is understanding what needs to be moved, where it needs to go and when you plan to move.</p>
          <p>Green World Relocators helps customers discuss their relocation requirements and the services needed for their move. Whether you are searching for packers and movers near me or comparing Coimbatore packers and movers, contact us to check the arrangements available for your location and date.</p>
          <div className="actions">
            <a className="btn btn-green" href={telLink}><Icon name="phone" />Speak to Our Team</a>
          </div>
        </div>
        <aside className="carton">
          <h3>Tell us about your move</h3>
          <p>A useful quotation starts with a few details. Keep these ready when you call:</p>
          <ul>
            {estimateChecklist.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
          </ul>
          <p className="carton-call"><a href={telLink}>Call {business.phone}</a> to discuss your requirements.</p>
        </aside>
      </div>
    </section>
  );
}

export function Quotation({ startEnquiry }) {
  return (
    <section className="section quotation" id="quotation">
      <div className="wrap quotation-grid">
        <div>
          <p className="eyebrow">Plan before you move</p>
          <h2>What affects your moving quotation?</h2>
          <p>There is no single price for every move. The cost depends on the details of your relocation.</p>
          <ul className="factors">
            {quotationFactors.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <div className="actions">
            <a className="btn btn-green" href="#enquiry" onClick={toEnquiry(startEnquiry)}>Request a Quotation <Icon name="arrow" /></a>
          </div>
        </div>
        <div>
          <Photo name="appliance" sizes="(min-width: 960px) 45vw, 100vw" alt="Mover wrapping a washing machine beside GWR cartons" />
          <p className="eyebrow">Customer-first coordination</p>
          <h2 className="h-small">Why Contact Green World Relocators?</h2>
          <p>Choosing packers and movers is about finding a service that understands your move. Before you confirm, you should be able to explain your requirements, understand what is included and discuss the estimated charges.</p>
          <ul className="ticks">
            {reasons.map((r) => <li key={r}><Icon name="check" />{r}</li>)}
          </ul>
          <p>Ask our team about service availability, inclusions and the moving schedule before booking.</p>
          <div className="actions">
            <a className="btn btn-line" href={telLink}><Icon name="phone" />Call {business.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Simple steps</p>
          <h2>How Our Shifting Enquiry Process Works</h2>
          <p>Know what information to share before arranging your move.</p>
        </div>
        <ol className="steps steps-6">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-no" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Areas({ startEnquiry }) {
  return (
    <section className="section areas" id="areas">
      <div className="wrap areas-grid">
        <div>
          <p className="eyebrow">Local moving enquiries</p>
          <h2>Areas We Serve in Coimbatore</h2>
          <p>Contact us with your exact pickup and delivery locations to check service availability.</p>
          <p className="small">Service availability may vary by location, date and type of move. Please confirm with our team.</p>
        </div>
        <ul className="area-list">
          {areas.map((a) => (
            <li key={a}>
              <button type="button" aria-label={`Enquire about moving from ${a}`} onClick={() => startEnquiry({ from: `${a}, Coimbatore` })}>{a}</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow">Helpful answers</p>
          <h2>Frequently Asked Questions</h2>
          <p>Answers to common questions about packers and movers in Coimbatore.</p>
        </div>
        <div>
          {faqs.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="closing">
      <Photo name="customer" sizes="(min-width: 960px) 55vw, 100vw" alt="A family standing with two movers beside a loaded truck" />
      <div className="closing-copy">
        <h2>Planning Your Next Move in Coimbatore?</h2>
        <p>Tell Green World Relocators where you are moving. Call now to discuss your requirements and request a quotation.</p>
        <ContactButtons onDark />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid footer-grid-4">
          <div className="footer-brand">
            <a href="#top" aria-label="Green World Relocators, back to top">
              <img src={logo} alt="GWR" width="480" height="178" loading="lazy" />
            </a>
            <p className="footer-name">Green World Relocators</p>
            <p>Packers and movers enquiries in Coimbatore for home shifting, house shifting, office relocation and local or intercity moving requirements.</p>
            <div className="footer-actions">
              <a className="footer-btn call" href={telLink}><Icon name="phone" />Call {business.phone}</a>
              <a className="footer-btn" href={whatsappLink(greeting)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp us</a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Quick links">
            <h2>Quick links</h2>
            <ul>
              {navLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
              <li><a href="#enquiry">Request a quote</a></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Moving services">
            <h2>Moving services</h2>
            <ul>
              {services.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Areas we serve">
            <h2>Areas we serve</h2>
            <ul>
              {areas.slice(0, 6).map((a) => <li key={a}><a href="#areas">{a}</a></li>)}
              <li><a className="footer-more" href="#areas">All areas <Icon name="arrow" /></a></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Green World Relocators. Packers and Movers in Coimbatore, Tamil Nadu.</p>
          <ul>
            <li><a href="sitemap.xml">Sitemap</a></li>
            <li><a href="#top">Back to top ↑</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={telLink}><Icon name="phone" />Call now</a>
      <a href={whatsappLink(greeting)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp</a>
    </div>
  );
}
