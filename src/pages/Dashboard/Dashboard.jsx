import { useEffect, useState } from "react";
import "./Dashboard.css";

const days = ["May 1", "May 2", "May 3", "May 4", "May 5", "May 6", "May 7"];
const series = [
  { name: "Accepted", color: "#18d493", values: [850, 665, 872, 710, 507, 671, 552] },
  { name: "Callback", color: "#18c5c8", values: [530, 782, 661, 458, 704, 528, 691] },
  { name: "Forwarded", color: "#7b5bd6", values: [620, 552, 640, 487, 624, 578, 462] },
  { name: "Missed", color: "#ff4e64", values: [160, 232, 119, 128, 395, 447, 430] },
  { name: "No Contact", color: "#118cf0", values: [710, 735, 565, 640, 550, 650, 501] },
  { name: "No Skill", color: "#2fa8ff", values: [550, 508, 278, 362, 535, 607, 413] },
  { name: "Overflow", color: "#f5c542", values: [493, 645, 661, 421, 501, 567, 364] },
  { name: "Voicemail", color: "#ff8b3d", values: [342, 426, 323, 242, 287, 408, 224] }
];

const skills = [
  ["Marketing", "ucc_support", 71],
  ["Production", "ucc_sales", 70],
  ["Purchasing", "ucc_marketing", 85],
  ["Sales", "ucc_backoffice", 74],
  ["Finance", "ucc_finance", 49]
];

function Donut({ value, size = 88 }) {
  const radius = 36;
  const dash = 2 * Math.PI * radius;
  return (
    <svg className="donut" width={size} height={size} viewBox="0 0 88 88" style={{ "--dash": dash, "--value": value }}>
      <circle cx="44" cy="44" r={radius} />
      <circle cx="44" cy="44" r={radius} />
      <text x="44" y="49" textAnchor="middle">{value}%</text>
    </svg>
  );
}

function Gauge({ value }) {
  return (
    <div className="gauge" style={{ "--value": value }}>
      <div className="gauge-arc" />
      <div className="gauge-value">
        <strong>{value}%</strong>
        <span>+10.2%</span>
      </div>
      <small>0%</small>
      <small>100%</small>
    </div>
  );
}

export default function Dashboard({ currentAccount, goTo, tickets, todos, users }) {
  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState({ city: "Delhi", temp: "31", source: "Default" });
  const solvedTickets = tickets.filter((ticket) => ticket.status === "Solved").length;
  const pendingTasks = todos.filter((todo) => !todo.done).length;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current=temperature_2m&timezone=auto")
      .then((response) => response.json())
      .then((data) => {
        const temp = Math.round(data.current.temperature_2m);
        setWeather({ city: "Delhi", temp, source: "Open-Meteo" });
      })
      .catch(() => setWeather({ city: "Delhi", temp: "31", source: "Default" }));
  }, []);

  return (
    <div className="dashboard-page">
      <section className="left-metrics">
        <h2>Service Level Agreement</h2>
        <div className="hero-donut">
          <Donut value={82.4} size={176} />
          <span>+10.2%</span>
        </div>
        <div className="bar-stat">
          <span>Accepted</span>
          <strong>2511</strong>
          <i style={{ width: "92%", background: "#18d493" }} />
        </div>
        <div className="bar-stat">
          <span>Missed</span>
          <strong>876</strong>
          <i style={{ width: "12%", background: "#ff4e64" }} />
        </div>
        <h2>Handle Rate</h2>
        <Gauge value={90.2} />
        <div className="mini-stat-grid">
          {[
            ["Avg. Queue Time", "00:00:08", "+00:00:03"],
            ["Avg. Time To Answer", "00:01:54", "-00:00:12"],
            ["Quickdrop", "363", "+26"],
            ["Avg. Talktime", "00:01:54", "+00:00:12"],
            ["Decline <20", "7", "-4"],
            ["Answer >10", "21", "+2"],
            ["Avg. Decline", "00:01:52", "+00:00:04"],
            ["Longest Wait", "00:00:57", "+00:00:06"]
          ].map(([label, value, delta]) => (
            <div className="mini-stat" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small className={delta.startsWith("-") ? "bad" : ""}>{delta}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="main-dashboard">
        <div className="welcome-panel">
          <span>{currentAccount.accountType === "admin" ? "Admin Access" : "User Access"}</span>
          <h2>
            {currentAccount.accountType === "admin"
              ? "Welcome Admin to Dashboard"
              : `Welcome ${currentAccount.name} to Dashboard`}
          </h2>
          <p>{currentAccount.email}</p>
        </div>
        <div className="live-dashboard-cards">
          <article>
            <span>Live Date</span>
            <strong>{now.toLocaleDateString([], { weekday: "short", day: "2-digit", month: "short", year: "numeric" })}</strong>
            <small>{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</small>
          </article>
          <article>
            <span>Temperature</span>
            <strong>{weather.temp} C</strong>
            <small>{weather.city} weather - {weather.source}</small>
          </article>
          <article>
            <span>Users</span>
            <strong>{users.length}</strong>
            <small>Manual user records</small>
          </article>
          <article>
            <span>Solved Tickets</span>
            <strong>{solvedTickets}/{tickets.length}</strong>
            <small>{pendingTasks} pending tasks</small>
          </article>
        </div>
        <div className="section-toolbar">
          <h2>Dialogue Volume</h2>
          <button onClick={() => goTo("tickets")} type="button">View Tickets</button>
        </div>
        <div className="chart-panel">
          <div className="bar-chart">
            {days.map((day, dayIndex) => (
              <div className="bar-day" key={day}>
                <div className="bars">
                  {series.map((item) => (
                    <span
                      key={item.name}
                      style={{ height: `${item.values[dayIndex] / 9.4}px`, background: item.color }}
                    />
                  ))}
                </div>
                <small>{day}</small>
              </div>
            ))}
          </div>
          <div className="legend">
            {series.map((item) => (
              <span key={item.name}><i style={{ background: item.color }} />{item.name}</span>
            ))}
          </div>
        </div>

        <div className="dashboard-grid">
          <section className="skills-panel">
            <h2>The 5 Most Used Skills</h2>
            {skills.map(([name, queue, value], index) => (
              <article className="skill-row" key={name}>
                <b>{index + 1}</b>
                <Donut value={value} size={70} />
                <div className="skill-main">
                  <div className="skill-title">
                    <span>{name}</span>
                    <span>{queue}</span>
                  </div>
                  <div className="skill-bars">
                    <label>Accepted <strong>{index === 0 ? 124 : 17}</strong></label>
                    <i><em style={{ width: `${Math.min(value + 12, 94)}%` }} /></i>
                    <label>Missed <strong>{index === 0 ? 17 : 1}</strong></label>
                    <i><em className="missed" style={{ width: `${Math.max(4, 100 - value)}%` }} /></i>
                  </div>
                </div>
                <div className="time-cell">
                  <span>Avg. Queue Time</span>
                  <strong>00:00:18</strong>
                  <small>-00:00:02</small>
                </div>
              </article>
            ))}
          </section>

          <section className="modality-panel">
            <h2>Dialogue Volume by Modality</h2>
            <div className="total-row">
              <span>Total</span>
              <strong>5739</strong>
            </div>
            <div className="stacked-bar">
              <span style={{ width: "3%", background: "#ff4e64" }} />
              <span style={{ width: "4%", background: "#ff8b3d" }} />
              <span style={{ width: "13%", background: "#18d493" }} />
              <span style={{ width: "80%", background: "#118cf0" }} />
            </div>
            <div className="modality-grid">
              {[
                ["5793", "Call", "#118cf0"],
                ["515", "Chat", "#18d493"],
                ["200", "Outbound", "#ff4e64"],
                ["13", "Direct Dialer", "#ff8b3d"],
                ["37", "E-mail", "#7b5bd6"],
                ["7", "Callback", "#c84ad9"],
                ["3", "Text", "#18d493"],
                ["0", "Voicemail", "#f5c542"],
                ["0", "Autonomous", "#18c5c8"],
                ["0", "Dialer", "#8f9aa3"]
              ].map(([value, label, color]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span><i style={{ background: color }} />{label}</span>
                </div>
              ))}
            </div>
            <h2>Service License Agreement by Date</h2>
            <div className="line-chart">
              <svg viewBox="0 0 520 205" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#118cf0" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#118cf0" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                <path d="M20 120 L95 105 L170 134 L245 105 L320 115 L395 124 L500 111 L500 190 L20 190 Z" fill="url(#area)" />
                <path d="M20 120 L95 105 L170 134 L245 105 L320 115 L395 124 L500 111" fill="none" stroke="#118cf0" strokeWidth="5" />
                <path d="M20 116 L500 116" stroke="#ff8b3d" strokeDasharray="7 7" strokeWidth="2" />
              </svg>
              <div className="line-days">
                {days.map((day) => <span key={day}>{day}</span>)}
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
