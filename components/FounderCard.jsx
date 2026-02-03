export default function FounderCard({ name, role, team, bio, avatar }) {
  return (
    <div className="founder-card">
      <div className="founder-avatar">
        <img src={avatar} alt={name} />
      </div>

      <div className="founder-info">
        <div className="founder-name">{name}</div>
        <div className="founder-role">{role}</div>
        <div className="founder-team">{team}</div>
        <div className="founder-bio">{bio}</div>
      </div>
    </div>
  );
}
