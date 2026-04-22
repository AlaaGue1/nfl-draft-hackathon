import './PlayerCard.css';
 
/**
 * PlayerCard
 *
 * Props:
 *   name         {string}  — player full name
 *   position     {string}  — "QB" | "RB" | "WR"
 *   college      {string}  — college team name
 *   avgYards     {number}  — average yards per season
 *   avgPoints    {number}  — average points per season
 *   draftRank    {number}  — predicted draft ranking
 *   draftedTeam  {string}  — predicted NFL team
 *   imageSrc     {string}  — (optional) player photo URL or imported asset
 */
export default function PlayerCard({
  name,
  position,
  college,
  avgYards,
  avgPoints,
  draftRank,
  draftedTeam,
  imageSrc,
}) {
  const pos = position?.toUpperCase();
 
  return (
    <div className={`pc-card pc-pos-${pos}`}>
 
      {/* ── Photo panel ───────────────────────────────── */}
      <div className="pc-photo">
        {imageSrc ? (
          <img src={imageSrc} alt={name} className="pc-photo-img" />
        ) : (
          <div className="pc-photo-placeholder">
            <svg className="pc-silhouette" viewBox="0 0 100 160" fill="currentColor">
              <ellipse cx="50" cy="22" rx="16" ry="18" />
              <path d="M20 80 Q18 55 50 52 Q82 55 80 80 L76 130 Q74 138 66 136 L34 136 Q26 138 24 130 Z" />
              <path d="M20 80 L4 100 Q0 112 8 116 L18 110 L24 100" />
              <path d="M80 80 L96 100 Q100 112 92 116 L82 110 L76 100" />
              <path d="M34 136 L28 160 L42 160 L50 140 L58 160 L72 160 L66 136" />
            </svg>
            <span className="pc-photo-label">Photo</span>
          </div>
        )}
 
        {/* large ghost rank number in photo panel */}
        <span className="pc-rank-ghost">#{draftRank}</span>
      </div>
 
      {/* ── Info panel ────────────────────────────────── */}
      <div className="pc-info">
 
        {/* header */}
        <div className="pc-header">
          <span className="pc-badge">{pos}</span>
          <h2 className="pc-name">{name}</h2>
          <p className="pc-college">{college}</p>
        </div>
 
        {/* stats */}
        <div className="pc-stats">
          <div className="pc-stat">
            <span className="pc-stat-label">Avg Yds</span>
            <span className="pc-stat-value">{Number(avgYards).toLocaleString()}</span>
          </div>
          <div className="pc-stat">
            <span className="pc-stat-label">Avg Pts</span>
            <span className="pc-stat-value pc-stat-gold">{Number(avgPoints).toFixed(1)}</span>
          </div>
          <div className="pc-stat">
            <span className="pc-stat-label">Draft Rank</span>
            <span className="pc-stat-value">#{draftRank}</span>
          </div>
        </div>
 
        {/* footer */}
        <div className="pc-footer">
          <div>
            <p className="pc-footer-label">Projected Pick</p>
            <p className="pc-footer-team">{draftedTeam}</p>
          </div>
          <span className="pc-pick-badge">Pick #{draftRank}</span>
        </div>
 
      </div>
    </div>
  );
}