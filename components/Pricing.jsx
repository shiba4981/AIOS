import { pricingTiers } from '../data/content';
import Icons from './Icons';

export default function Pricing() {
  return (
    <section id="pricing" className="container section">
      <div className="section-header">
        <h2>Service Packages</h2>
        <p className="muted">Choose the perfect solution for your business</p>
      </div>

      <div className="pricing-grid">
        {pricingTiers.map((tier, index) => (
          <div key={index} className={`pricing-card ${tier.popular ? 'featured' : ''}`}>
            {tier.popular && (
              <div className="pricing-badge">Most Popular</div>
            )}
            
            <div className="pricing-header">
              <h3>{tier.name}</h3>
              <div className="pricing-price">{tier.price}</div>
              <p className="pricing-description">{tier.description}</p>
            </div>

            <ul className="pricing-features">
              {tier.features.map((feature, featureIndex) => (
                <li key={featureIndex}>
                  <span className="feature-icon"><Icons.Check /></span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="pricing-cta">
              <button className="btn-primary btn-block">
                Get Started
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

