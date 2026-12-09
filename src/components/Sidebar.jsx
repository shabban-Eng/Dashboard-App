const ITEMS = [
  { id: "home", icon: "fa-house", label: "home" },
  { id: "reports", icon: "fa-chart-pie", label: "reports" },
  { id: "settings", icon: "fa-gear", label: "settings" },
];

export default function Sidebar({ t, tab, setTab }) {
  return (
    <aside>
      <div className="brand">
        <i className="fa-solid fa-wallet"></i>
        <span>{t.appName}</span>
      </div>
      <ul className="menu">
        {ITEMS.map((item) => (
          <li key={item.id} className={tab === item.id ? "active" : ""}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setTab(item.id);
              }}
            >
              <i className={`fa-solid ${item.icon}`}></i>
              <span>{t[item.label]}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
