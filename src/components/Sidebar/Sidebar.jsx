import "./Sidebar.css";

export default function Sidebar({ activePage, items, onNavigate }) {
  return (
    <aside className="sidebar">
      <button className="brand-mark" onClick={() => onNavigate("dashboard")} type="button" aria-label="Dashboard home">
        <span />
        <span />
        <span />
      </button>
      <nav aria-label="Main navigation">
        {items.map((item) => (
          <button
            className={activePage === item.id ? "active" : ""}
            key={item.id}
            onClick={() => onNavigate(item.id)}
            type="button"
          >
            <b>{item.short}</b>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
