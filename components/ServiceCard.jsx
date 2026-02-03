


export default function ServiceCard({ emoji, title, desc, details, features, link, onBook }) {
  const CardContent = () => (
    <>
      <span className="emoji">{emoji}</span>
      <span className="title">{title}</span>
      <span className="desc">{desc}</span>
      {details && <span className="service-details">{details}</span>}
      {features && (
        <div className="service-features">
          {features.map((feature, index) => (
            <span key={index} className={`feature-tag stagger-${(index % 6) + 1}`}>{feature}</span>
          ))}
        </div>
      )}
      
      {/* Booking Button */}
      {onBook && (
        <div className="service-booking">
          <button
            className="service-book-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onBook(title);
            }}
          >
            Book Now
          </button>
        </div>
      )}
    </>
  );

  // If link exists, wrap in anchor tag, otherwise use div
  return link ? (
    <a href={link} className="service-card card-morph magnetic" target="_blank" rel="noopener noreferrer">
      <CardContent />
    </a>
  ) : (
    <div className="service-card card-morph magnetic">
      <CardContent />
    </div>
  );
}
