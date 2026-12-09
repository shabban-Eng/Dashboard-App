export default function Header({ t, userName, theme, onSettings, onToggleTheme }) {
  return (
    <header>
      <div className="header-user">
        <h2>{t.welcome + (userName || "user")}</h2>
      </div>
      <div className="header-actions">
        <button className="icon-btn" title={t.settings} onClick={onSettings}>
          <i className="fa-solid fa-gear"></i>
        </button>
        <button className="icon-btn" title={t.changeTheme} onClick={onToggleTheme}>
          <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
        </button>
      </div>
    </header>
  );
}
