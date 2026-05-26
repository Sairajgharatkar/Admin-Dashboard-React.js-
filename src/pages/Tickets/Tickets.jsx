import { useState } from "react";
import StatsCard from "../../components/Cards/StatsCard.jsx";
import "./Tickets.css";

const emptyTicket = {
  title: "",
  priority: "Medium",
  owner: ""
};

export default function Tickets({ addTicket, goTo, tickets, toggleTicketStatus }) {
  const [ticketForm, setTicketForm] = useState(emptyTicket);
  const solvedTickets = tickets.filter((ticket) => ticket.status === "Solved").length;
  const unsolvedTickets = tickets.length - solvedTickets;

  const updateField = (event) => {
    const { name, value } = event.target;
    setTicketForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const submitTicket = (event) => {
    event.preventDefault();
    addTicket(ticketForm);
    setTicketForm(emptyTicket);
  };

  return (
    <section className="admin-page">
      <div className="page-heading">
        <div>
          <p>Support</p>
          <h2>Tickets</h2>
        </div>
        <button className="page-action" onClick={() => goTo("chat")} type="button">Message Team</button>
      </div>
      <div className="stats-grid">
        <StatsCard label="Unsolved Tickets" value={unsolvedTickets} delta="Needs action" tone="red" />
        <StatsCard label="Solved Tickets" value={solvedTickets} delta="Completed" />
        <StatsCard label="Total Tickets" value={tickets.length} delta="Live list" tone="blue" />
      </div>
      <form className="ticket-form" onSubmit={submitTicket}>
        <input name="title" onChange={updateField} placeholder="Ticket title" required value={ticketForm.title} />
        <select name="priority" onChange={updateField} value={ticketForm.priority}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input name="owner" onChange={updateField} placeholder="Owner name" required value={ticketForm.owner} />
        <button type="submit">Add Ticket</button>
      </form>
      <div className="data-panel ticket-panel">
        {tickets.map((ticket) => (
          <article className="ticket-row" key={ticket.id}>
            <b>#{ticket.id}</b>
            <span>{ticket.title}</span>
            <small className={ticket.priority.toLowerCase()}>{ticket.priority}</small>
            <em className={ticket.status.toLowerCase()}>{ticket.status}</em>
            <strong>{ticket.owner}</strong>
            <button onClick={() => toggleTicketStatus(ticket.id)} type="button">
              Mark {ticket.status === "Solved" ? "Unsolved" : "Solved"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
