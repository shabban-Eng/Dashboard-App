import { useEffect, useState } from "react";
import useAppData from "./hooks/useAppData";
import { translations } from "./data/translations";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import HomeTab from "./components/HomeTab";
import ReportsTab from "./components/ReportsTab";
import SettingsTab from "./components/SettingsTab";

export default function App() {
  const data = useAppData();
  const { settings } = data;
  const [tab, setTab] = useState("home");
  const t = translations[settings.lang];

  useEffect(() => {
    document.body.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  useEffect(() => {
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === "ar" ? "rtl" : "ltr";
  }, [settings.lang]);

  const toggleTheme = () =>
    data.updateSettings({ theme: settings.theme === "dark" ? "light" : "dark" });

  return (
    <>
      <Sidebar t={t} tab={tab} setTab={setTab} />
      <div className="main-content">
        <Header
          t={t}
          userName={settings.userName}
          theme={settings.theme}
          onSettings={() => setTab("settings")}
          onToggleTheme={toggleTheme}
        />
        <div className="dashboard-body">
          {/* الرئيسية تبقى محمّلة (مخفية) كي لا يضيع ما كُتب في النموذج عند التنقل */}
          <div style={{ display: tab === "home" ? "block" : "none" }}>
            <HomeTab t={t} data={data} />
          </div>
          {tab === "reports" && <ReportsTab t={t} data={data} />}
          {tab === "settings" && <SettingsTab t={t} data={data} />}
        </div>
      </div>
    </>
  );
}
