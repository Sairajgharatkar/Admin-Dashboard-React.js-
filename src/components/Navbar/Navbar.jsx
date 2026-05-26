import "./Navbar.css";

export default function Navbar({ activeLabel, currentAccount, onLogout }) {
  const initials = currentAccount.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const today = new Date().toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });

  return (
    <header className="navbar">
      <div className="navbar-title">
        <span>{currentAccount.accountType === "admin" ? "Admin Work Dashboard" : "User Work Dashboard"}</span>
        <h1>{activeLabel}</h1>
      </div>
      <div className="navbar-actions">
        <div className="account-chip">
          <b>{initials}</b>
          <div>
            <strong>{currentAccount.name}</strong>
            <small>{currentAccount.role}</small>
          </div>
        </div>
        <button className="date-chip" type="button">{today}</button>
        <button className="logout-button" onClick={onLogout} type="button">Logout</button>
      </div>
    </header>
  );
}
