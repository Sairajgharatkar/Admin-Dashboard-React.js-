import "./Calendar.css";

const events = [
  ["09:30", "Daily SLA check", "Operations"],
  ["11:00", "CRM migration standup", "Projects"],
  ["14:00", "Ticket triage", "Support"],
  ["16:30", "Agent coaching review", "Managers"]
];

export default function Calendar({ goTo }) {
  return (
    <section className="calendar-page">
      <div className="page-heading">
        <div>
          <p>Schedule</p>
          <h2>Calendar</h2>
        </div>
        <button className="page-action" onClick={() => goTo("projects")} type="button">View Projects</button>
      </div>
      <div className="calendar-layout">
        <div className="month-grid">
          {Array.from({ length: 35 }, (_, index) => (
            <button className={[5, 12, 19, 26].includes(index) ? "marked" : ""} key={index} type="button">
              {index + 1}
            </button>
          ))}
        </div>
        <div className="event-list">
          {events.map(([time, title, team]) => (
            <article key={title}>
              <strong>{time}</strong>
              <div>
                <h3>{title}</h3>
                <span>{team}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
