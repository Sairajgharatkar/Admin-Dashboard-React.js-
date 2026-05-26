import StatsCard from "../../components/Cards/StatsCard.jsx";
import "./Projects.css";

const projects = [
  ["Voice Analytics", "Design review", "78%"],
  ["CRM Migration", "Testing", "64%"],
  ["Agent Coaching", "Live", "91%"],
  ["SLA Forecast", "Planning", "42%"]
];

export default function Projects({ goTo }) {
  return (
    <section className="admin-page">
      <div className="page-heading">
        <div>
          <p>Delivery</p>
          <h2>Projects</h2>
        </div>
        <button className="page-action" onClick={() => goTo("calendar")} type="button">Open Calendar</button>
      </div>
      <div className="stats-grid">
        <StatsCard label="Open Projects" value="12" delta="+3 active" />
        <StatsCard label="Due This Week" value="4" delta="2 high focus" tone="orange" />
        <StatsCard label="Completed" value="18" delta="+22%" tone="blue" />
      </div>
      <div className="project-grid">
        {projects.map(([name, stage, progress]) => (
          <article className="project-card" key={name}>
            <span>{stage}</span>
            <h3>{name}</h3>
            <div className="progress-line"><i style={{ width: progress }} /></div>
            <strong>{progress}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
