import { portfolio } from '../data/content';
import { useState } from 'react';
import Icons from './Icons';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(portfolio.map(item => item.category))];
  
  const filteredPortfolio = selectedCategory === 'All' 
    ? portfolio 
    : portfolio.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="container section">
      <div className="section-header">
        <h2>Our Portfolio</h2>
        <p className="muted">Showcasing our work across all services</p>
      </div>

      <div className="portfolio-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filteredPortfolio.map((item, index) => (
          <div key={index} className="portfolio-card">
            <div className="portfolio-image">
              <img src={item.image} alt={item.title} />
              <div className="portfolio-overlay">
                <div className="portfolio-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="portfolio-tags">
                    {item.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="portfolio-tag">{tag}</span>
                    ))}
                  </div>
                  <button className="portfolio-view-btn">View Details</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

