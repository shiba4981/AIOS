import React, { useEffect, useState } from 'react';

export default function OptimizedHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`hero particles-enhanced parallax-element ${isVisible ? 'visible' : ''}`} data-parallax="0.3">
      {/* Floating decorative elements */}
      <div className="floating-element floating-element-1" data-speed="0.2"></div>
      <div className="floating-element floating-element-2" data-speed="0.4"></div>
      <div className="floating-element floating-element-3" data-speed="0.6"></div>
      
      <div className="container">
        <div className="hero-content">
          <div className="eyebrow stagger-child reveal-element" data-delay="200">🌟 India's Premier All-In-One Solution</div>
          <h1 className="hero-title text-gold-shift stagger-child reveal-element" data-delay="400">
            Turn Your Business Vision into{' '}
            <span className="highlight">Extraordinary Reality</span>
          </h1>
          <p className="hero-sub stagger-child reveal-element" data-delay="600">
            From stunning websites to flawless events, from creative designs to robust construction - we orchestrate every detail of your success story. No more juggling multiple vendors. No more compromise. Just exceptional results that exceed expectations.
          </p>
          <div className="cta-group stagger-child reveal-element" data-delay="800">
            <a href="#contact" className="btn btn-primary btn-ultra magnetic">
              🚀 Start Your Project Today
            </a>
            <a href="#services" className="btn btn-secondary btn-liquid magnetic">
              Explore Our Services
            </a>
          </div>
          <div className="hero-accolade stagger-child reveal-element card-depth-2" data-delay="1000">
            <span className="stat">500+</span> Successful Projects • <span className="stat">50+</span> Happy Clients • <span className="stat">5+</span> Years Excellence
          </div>
        </div>
      </div>
      
      {/* Enhanced decorative orbs */}
      <div className="hero-deco card-morph"></div>
    </section>
  );
}
