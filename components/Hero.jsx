import Icons from './Icons';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content-centered">
          <div className="hero-main-content">
            <span className="eyebrow">Professional Business Solutions</span>
            <h1 className="hero-title">All-In-One Solution for Your Business</h1>
            <p className="hero-sub">
              Comprehensive services including event management, web development, 
              graphic design, construction, architecture, and more.
            </p>
            <div className="cta-group">
              <a href="#services" className="btn-primary">Explore Services</a>
              <a href="#contact" className="btn-secondary">Contact Us</a>
            </div>
            <div className="hero-accolade">
              <span className="stat">500+</span> projects completed
            </div>
          </div>
          <div className="hero-visual-element">
            <div className="hero-illustration">
              <Icons.Building />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

