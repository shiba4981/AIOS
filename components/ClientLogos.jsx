export default function ClientLogos() {
  return (
    <section className="client-section">
      <div className="section-header">
        <h2>Trusted By</h2>
        <p className="muted">Partnering with businesses worldwide</p>
      </div>
      
      <div className="client-logos">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div key={num} className="client-logo">
            <img 
              src={`https://via.placeholder.com/120x40?text=Client+${num}`} 
              alt={`Client ${num}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

