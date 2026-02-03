import { useState } from 'react';

export default function BusinessCalculator() {
  const [selectedService, setSelectedService] = useState('');
  const [projectSize, setProjectSize] = useState('medium');
  const [timeline, setTimeline] = useState('normal');
  const [additionalFeatures, setAdditionalFeatures] = useState([]);
  const [result, setResult] = useState(null);

  const services = [
    { id: 'event', name: 'Event Management', basePrice: 5000 },
    { id: 'design', name: 'Graphic Design', basePrice: 2000 },
    { id: 'web', name: 'Web Development', basePrice: 8000 },
    { id: 'construction', name: 'Construction', basePrice: 15000 },
    { id: 'consulting', name: 'Business Consulting', basePrice: 3000 },
    { id: 'marketing', name: 'Digital Marketing', basePrice: 4000 },
    { id: 'mobile', name: 'Mobile App Development', basePrice: 12000 },
    { id: 'automation', name: 'Process Automation', basePrice: 6000 },
    { id: 'data', name: 'Data Analytics', basePrice: 5500 },
    { id: 'ai', name: 'AI Solutions', basePrice: 10000 },
    { id: 'cloud', name: 'Cloud Migration', basePrice: 9000 }
  ];

  const sizeMultipliers = {
    small: 0.7,
    medium: 1.0,
    large: 1.5,
    enterprise: 2.2
  };

  const timelineMultipliers = {
    rush: 1.4,
    fast: 1.2,
    normal: 1.0,
    relaxed: 0.9
  };

  const featurePrices = {
    'premium-support': 1500,
    'analytics': 800,
    'training': 1200,
    'maintenance': 2000,
    'integration': 2500,
    'custom-design': 1800
  };

  const handleFeatureToggle = (feature) => {
    setAdditionalFeatures(prev => 
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const calculatePrice = () => {
    const service = services.find(s => s.id === selectedService);
    if (!service) return;

    const basePrice = service.basePrice;
    const sizeMultiplier = sizeMultipliers[projectSize];
    const timelineMultiplier = timelineMultipliers[timeline];
    const featuresCost = additionalFeatures.reduce((sum, feature) => 
      sum + (featurePrices[feature] || 0), 0
    );

    const subtotal = (basePrice * sizeMultiplier * timelineMultiplier) + featuresCost;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    setResult({
      service: service.name,
      basePrice,
      sizeMultiplier,
      timelineMultiplier,
      featuresCost,
      subtotal,
      tax,
      total,
      breakdown: {
        size: projectSize,
        timeline,
        features: additionalFeatures
      }
    });
  };

  const resetCalculator = () => {
    setSelectedService('');
    setProjectSize('medium');
    setTimeline('normal');
    setAdditionalFeatures([]);
    setResult(null);
  };

  return (
    <section id="calculator" className="container section">
      <div className="section-header">
        <h2>Business Calculator</h2>
        <p className="muted">Get instant pricing estimates for your project</p>
      </div>

      <div className="calculator-container">
        <div className="calculator-form">
          <div className="form-group">
            <label htmlFor="service-select">Select Service</label>
            <select
              id="service-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="">Choose a service</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="project-size">Project Size</label>
              <select
                id="project-size"
                value={projectSize}
                onChange={(e) => setProjectSize(e.target.value)}
              >
                <option value="small">Small (1-10 users)</option>
                <option value="medium">Medium (11-50 users)</option>
                <option value="large">Large (51-200 users)</option>
                <option value="enterprise">Enterprise (200+ users)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="timeline">Timeline</label>
              <select
                id="timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
              >
                <option value="rush">Rush (1-2 weeks)</option>
                <option value="fast">Fast (2-4 weeks)</option>
                <option value="normal">Normal (1-3 months)</option>
                <option value="relaxed">Relaxed (3+ months)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Additional Features</label>
            <div className="features-grid">
              {Object.entries(featurePrices).map(([key, price]) => (
                <label key={key} className="feature-checkbox">
                  <input
                    type="checkbox"
                    checked={additionalFeatures.includes(key)}
                    onChange={() => handleFeatureToggle(key)}
                  />
                  <span className="checkmark"></span>
                  <span className="feature-info">
                    <span className="feature-name">
                      {key.split('-').map(word => 
                        word.charAt(0).toUpperCase() + word.slice(1)
                      ).join(' ')}
                    </span>
                    <span className="feature-price">+${price.toLocaleString()}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="calculator-actions">
            <button
              onClick={calculatePrice}
              disabled={!selectedService}
              className="btn-primary"
            >
              Calculate Price
            </button>
            <button onClick={resetCalculator} className="btn-secondary">
              Reset
            </button>
          </div>
        </div>

        {result && (
          <div className="calculator-results">
            <div className="results-header">
              <h3>Price Estimate</h3>
              <p className="muted">For {result.service}</p>
            </div>

            <div className="price-breakdown">
              <div className="breakdown-item">
                <span>Base Price</span>
                <span>${result.basePrice.toLocaleString()}</span>
              </div>
              
              <div className="breakdown-item">
                <span>Size Multiplier ({result.breakdown.size})</span>
                <span>×{result.sizeMultiplier}</span>
              </div>
              
              <div className="breakdown-item">
                <span>Timeline Multiplier ({result.breakdown.timeline})</span>
                <span>×{result.timelineMultiplier}</span>
              </div>

              {result.featuresCost > 0 && (
                <div className="breakdown-item">
                  <span>Additional Features</span>
                  <span>${result.featuresCost.toLocaleString()}</span>
                </div>
              )}

              <div className="breakdown-item">
                <span>Subtotal</span>
                <span>${result.subtotal.toLocaleString()}</span>
              </div>

              <div className="breakdown-item">
                <span>Tax (8%)</span>
                <span>${result.tax.toLocaleString()}</span>
              </div>

              <div className="breakdown-total">
                <span>Total Estimate</span>
                <span>${result.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="results-footer">
              <p className="muted small">
                * This is an estimate. Final pricing may vary based on specific requirements.
              </p>
              <button className="btn-primary">
                Get Detailed Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

