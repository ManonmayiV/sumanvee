import CategoryExplorer from "./CategoryExplorer";
import { services } from "./data";

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="nav">
        <a href="#top" className="nav__brand">
          SuManVee
        </a>
        <nav className="nav__links">
          <a href="#events">Events</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="top">
        <div className="hero__inner">
          <p className="hero__eyebrow">Event Planning Studio</p>
          <h1 className="hero__title">SuManVee</h1>
          <p className="hero__tagline">Creative Aesthetics and Party Styling</p>
          <p className="hero__desc">
            From intimate poojas to grand weddings, we craft every detail —
            decorations, food, transportation, priest services and complete
            pooja requirements — into a celebration to remember.
          </p>
          <div className="hero__cta">
            <a href="#events" className="btn btn--primary">
              Explore Events
            </a>
            <a href="#contact" className="btn btn--ghost">
              Plan Your Event
            </a>
          </div>
        </div>
      </section>

      {/* Event categories with interactive decoration images */}
      <section className="section" id="events">
        <div className="section__head">
          <h2 className="section__title">Events We Style</h2>
          <p className="section__sub">
            Select a category to preview decoration ideas tailored to the
            occasion.
          </p>
        </div>
        <CategoryExplorer />
      </section>

      {/* Services */}
      <section className="section section--alt" id="services">
        <div className="section__head">
          <h2 className="section__title">Our Services</h2>
          <p className="section__sub">
            One studio for everything your event needs.
          </p>
        </div>
        <div className="services">
          {services.map((s) => (
            <article className="service-card" key={s.id}>
              <div className="service-card__icon" aria-hidden="true">
                {s.icon}
              </div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="contact">
          <h2 className="section__title">Let&apos;s Plan Together</h2>
          <p className="section__sub">
            Tell us about your occasion and we&apos;ll design an experience
            around it.
          </p>
          <div className="contact__cards">
            <a className="contact__card" href="mailto:hello@sumanvee.com">
              <span className="contact__label">Email</span>
              <span className="contact__value">hello@sumanvee.com</span>
            </a>
            <a className="contact__card" href="tel:+910000000000">
              <span className="contact__label">Call / WhatsApp</span>
              <span className="contact__value">+91 00000 00000</span>
            </a>
            <div className="contact__card">
              <span className="contact__label">Hours</span>
              <span className="contact__value">Mon–Sun, 9am–8pm</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p className="footer__brand">SuManVee</p>
        <p className="footer__tag">Creative Aesthetics and Party Styling</p>
        <p className="footer__copy">
          © {new Date().getFullYear()} SuManVee. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
