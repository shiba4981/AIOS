import { founders } from '../data/founders';

export default function Founders() {
  return (
    <section id="founders" className="founders">
      <div className="container">
        <div className="section-header">
          <h2>Meet Our Team</h2>
          <p className="muted">The professionals behind our success</p>
        </div>

        <div className="founders-grid">
          {founders.map((founder, index) => (
            <div key={index} className="founder-card">
              <div className="founder-avatar">
                <img src={founder.image} alt={founder.name} />
              </div>
              <div className="founder-info">
                <div className="founder-name">{founder.name}</div>
                <div className="founder-role">{founder.role}</div>
                <div className="founder-team">{founder.team}</div>
                <div className="founder-bio">{founder.bio}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

