import StatsCard from "../../components/Cards/StatsCard.jsx";
import "./Users.css";

export default function Users({ deleteUser, goTo, users }) {
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const projectUsers = users.filter((user) => user.department === "Projects").length;

  return (
    <section className="admin-page">
      <div className="page-heading">
        <div>
          <p>People</p>
          <h2>User Management</h2>
        </div>
        <button className="page-action" onClick={() => goTo("add-user")} type="button">Add User</button>
      </div>
      <div className="stats-grid">
        <StatsCard label="Total Users" value={users.length} delta="Manual list" />
        <StatsCard label="Online Now" value={activeUsers} delta="+12%" tone="blue" />
        <StatsCard label="Project Users" value={projectUsers} delta="Assigned team" tone="orange" />
      </div>
      <div className="user-card-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-avatar">{user.name.slice(0, 2).toUpperCase()}</div>
            <div>
              <h3>{user.name}</h3>
              <span>{user.role}</span>
            </div>
            <p>{user.email}</p>
            <small>Credential: {user.password}</small>
            <button onClick={() => deleteUser(user.id)} type="button">Delete User</button>
          </article>
        ))}
      </div>
      <div className="data-panel">
        <div className="table-row table-head">
          <span>Name</span>
          <span>Email</span>
          <span>Password</span>
          <span>Role</span>
          <span>Status</span>
          <span>Quality</span>
        </div>
        {users.map((user) => (
          <div className="table-row" key={user.id}>
            <span>{user.name}</span>
            <span>{user.email}</span>
            <span>{user.password}</span>
            <span>{user.role}</span>
            <span className={`status ${user.status.toLowerCase()}`}>{user.status}</span>
            <span>{user.quality}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
