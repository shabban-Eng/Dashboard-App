import { useState } from "react";
import { translations } from "../data/translations";

const CURRENCIES = [
  ["$", "currUSD"],
  ["€", "currEUR"],
  ["₪", "currILS"],
  ["EGP", "currEGP"],
  ["SAR", "currSAR"],
];

export default function SettingsTab({ t, data }) {
  const { settings } = data;
  const [draft, setDraft] = useState({
    userName: settings.userName || "user",
    monthlySalary: settings.monthlySalary ? String(settings.monthlySalary) : "",
    currency: settings.currency,
    lang: settings.lang,
  });
  const set = (key, value) => setDraft((d) => ({ ...d, [key]: value }));

  const save = () => {
    data.updateSettings({
      userName: draft.userName.trim() || settings.userName,
      monthlySalary: parseFloat(draft.monthlySalary) || 0,
      currency: draft.currency,
      lang: draft.lang,
    });
    alert(translations[draft.lang].savedSuccess);
  };

  return (
    <div className="card-box">
      <h3>{t.settingsTitle}</h3>
      <div className="settings-grid">
        <div className="form-group">
          <label>{t.userName}</label>
          <input type="text" value={draft.userName} onChange={(e) => set("userName", e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t.monthlySalaryInput}</label>
          <input
            type="number"
            placeholder="0.00"
            step="0.01"
            min="0"
            value={draft.monthlySalary}
            onChange={(e) => set("monthlySalary", e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>{t.currency}</label>
          <select value={draft.currency} onChange={(e) => set("currency", e.target.value)}>
            {CURRENCIES.map(([value, key]) => (
              <option key={value} value={value}>
                {t[key]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>{t.language}</label>
          <select value={draft.lang} onChange={(e) => set("lang", e.target.value)}>
            <option value="ar">العربية (Arabic)</option>
            <option value="en">English (الإنجليزية)</option>
          </select>
        </div>
        <div className="form-group form-btn-group" style={{ alignSelf: "flex-end" }}>
          <button type="button" className="btn-primary" onClick={save}>
            {t.saveSettings}
          </button>
        </div>
      </div>
    </div>
  );
}
