import { useState, useEffect } from 'react';

export default function PortfolioModal({ project, isOpen, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showTestimonial, setShowTestimonial] = useState(false);

  // Sample images for gallery (in real implementation, these would come from project data)
  const galleryImages = [
    project.image,
    project.image.replace('w=600&h=400', 'w=800&h=600'),
    project.image.replace('w=600&h=400', 'w=700&h=500'),
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="portfolio-modal-overlay" onClick={onClose}>
      <div className="portfolio-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="portfolio-modal-header">
          <div className="portfolio-modal-title">
            <h2>{project.title}</h2>
            <div className="portfolio-modal-meta">
              <span className="portfolio-category">{project.category}</span>
              <span className="portfolio-year">{project.year}</span>
              <span className={`portfolio-status ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Image Gallery */}
        <div className="portfolio-modal-gallery">
          <div className="gallery-container">
            <img 
              src={galleryImages[currentImageIndex]} 
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              className="gallery-main-image"
            />
            {galleryImages.length > 1 && (
              <>
                <button className="gallery-nav gallery-prev" onClick={prevImage}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15,18 9,12 15,6"></polyline>
                  </svg>
                </button>
                <button className="gallery-nav gallery-next" onClick={nextImage}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9,18 15,12 9,6"></polyline>
                  </svg>
                </button>
                <div className="gallery-indicators">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      className={`gallery-indicator ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Modal Content */}
        <div className="portfolio-modal-content">
          <div className="modal-content-grid">
            {/* Left Column - Main Info */}
            <div className="modal-main-info">
              <div className="project-description">
                <h3>Project Overview</h3>
                <p>{project.description}</p>
              </div>

              <div className="project-challenges-solutions">
                <div className="challenges-section">
                  <h4>Challenges</h4>
                  <ul>
                    {project.challenges.map((challenge, index) => (
                      <li key={index}>{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div className="solutions-section">
                  <h4>Our Solutions</h4>
                  <ul>
                    {project.solutions.map((solution, index) => (
                      <li key={index}>{solution}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="project-technologies">
                <h4>Technologies Used</h4>
                <div className="tech-tags">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Details */}
            <div className="modal-sidebar">
              <div className="project-stats">
                <h4>Project Results</h4>
                <div className="stats-grid">
                  {Object.entries(project.results).map(([key, value]) => (
                    <div key={key} className="stat-item">
                      <div className="stat-value">{value}</div>
                      <div className="stat-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-details">
                <h4>Project Details</h4>
                <div className="detail-item">
                  <span className="detail-label">Client:</span>
                  <span className="detail-value">{project.client}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{project.duration}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Budget:</span>
                  <span className="detail-value">{project.budget}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Team Size:</span>
                  <span className="detail-value">{project.teamSize}</span>
                </div>
              </div>

              <div className="project-tags">
                <h4>Tags</h4>
                <div className="modal-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="modal-tag">{tag}</span>
                  ))}
                </div>
              </div>

              {project.testimonial && (
                <div className="project-testimonial">
                  <h4>Client Feedback</h4>
                  <div className="testimonial-card">
                    <p className="testimonial-text">"{project.testimonial.text}"</p>
                    <div className="testimonial-author">
                      <strong>{project.testimonial.author}</strong>
                      <span>{project.testimonial.role}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="modal-actions">
                <button className="btn-primary modal-cta" onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }
                }}>
                  Request Similar Project
                </button>
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a href={project.liveUrl} className="btn-secondary modal-cta" target="_blank" rel="noopener noreferrer">
                    View Live Project
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
