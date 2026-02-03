import React, { useState } from 'react';

export default function OptimizedServiceCard({ icon, title, desc, details, features, link, onBook, renderIcon }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (onBook) {
      onBook(title);
    }
  };

  const CardContent = () => (
    <>
      <span className="service-icon" aria-label={title}>
        {renderIcon && renderIcon(icon)}
      </span>
      <span className="title">{title}</span>
      <span className="desc">{desc}</span>
      {details && <span className="service-details">{details}</span>}
      {features && (
        <div className="service-features" aria-label="Service features">
          {features.slice(0, 3).map((feature, index) => (
            <span key={index} className="feature-tag">{feature}</span>
          ))}
          {features.length > 3 && (
            <span className="feature-tag">+{features.length - 3} more</span>
          )}
        </div>
      )}
    </>
  );

  // Use button for booking functionality, anchor for external links
  if (link) {
    return (
      <a 
        href={link} 
        className="service-card" 
        target="_blank" 
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent />
      </a>
    );
  }

  return (
    <button
      className="service-card"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Book ${title} service`}
    >
      <CardContent />
    </button>
  );
}

