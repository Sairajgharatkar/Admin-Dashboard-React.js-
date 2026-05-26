import "./StatsCard.css";

export default function StatsCard({ label, value, delta, tone = "green" }) {
  return (
    <article className={`stats-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{delta}</small>
    </article>
  );
}
