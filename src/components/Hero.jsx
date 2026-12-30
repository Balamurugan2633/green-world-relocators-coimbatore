import { highlights } from '../content.js';
import ContactButtons from './ContactButtons.jsx';
import Icon from './Icon.jsx';
import Photo from './Photo.jsx';

export default function Hero({ enquiry, update, goToEnquiry }) {
  const onSubmit = (e) => {
    e.preventDefault();
    goToEnquiry();
  };

  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <div className="hero-copy">
          <p className="eyebrow">Moving made easier in Coimbatore</p>
          <h1>Packers and Movers in Coimbatore – Plan Your Move with Confidence</h1>
          <p>
            Planning to shift your home or office? Green World Relocators helps you organize packing, loading and
            transportation based on your moving requirements. Tell us where you are moving and get a quotation for your move.
          </p>
          <ContactButtons onDark />
          <ul className="hero-ticks">
            {highlights.map((h) => <li key={h}><Icon name="check" />{h}</li>)}
          </ul>
        </div>
        <Photo className="hero-photo" name="home" priority sizes="(min-width: 960px) 55vw, 100vw" alt="Green World Relocators team packing household goods in a living room" />
      </div>
      <div className="wrap">
        <form className="route" onSubmit={onSubmit}>
          <div className="route-intro">
            <h2>Planning a Move?</h2>
            <p>Let’s understand your shifting needs and plan the next steps.</p>
          </div>
          <div className="route-fields">
            <label>
              Moving from
              <input value={enquiry.from} onChange={(e) => update({ from: e.target.value })} placeholder="Pickup location" autoComplete="off" />
            </label>
            <span className="route-line" aria-hidden="true" />
            <label>
              Moving to
              <input value={enquiry.to} onChange={(e) => update({ to: e.target.value })} placeholder="Area or city" autoComplete="off" />
            </label>
            <button className="btn btn-green" type="submit">
              Get Free Quotation
              <Icon name="arrow" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
