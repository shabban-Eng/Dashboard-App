import { useState } from "react";
import StatCard from "./StatCard";
import { translations } from "../data/translations";
import { getCategoryDetails } from "../data/categories";
import { getTotals } from "../utils/stats";
import { money } from "../utils/format";

export default function ReportsTab({ t, data }) {
  const { settings, transactions } = data;
  const { lang, currency, monthlySalary } = settings;
  const [salaryText, setSalaryText] = useState(monthlySalary ? String(monthlySalary) : "");
  const { expense, byKey } = getTotals(transactions);
  const ratio = monthlySalary > 0 ? (expense / monthlySalary) * 100 : 0;

  const changeSalary = (value) => {
    setSalaryText(value);
    data.updateSettings({ monthlySalary: parseFloat(value) || 0 });
  };

  const exportJSON = () => {
    if (transactions.length === 0) return alert(t.nothingToExport);
    const backup = { settings, transactions, exportDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "masroufi_backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const importJSON = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const tt = translations[parsed?.settings?.lang] || t;
        alert(data.importData(parsed) ? tt.importSuccess : tt.importInvalid);
      } catch {
        alert(t.importError);
      }
    };
    reader.readAsText(file, "UTF-8");
  };

  const clearAll = () => {
    if (window.confirm(t.confirmClear)) data.clearTransactions();
  };

  const entries = Object.entries(byKey);

  return (
    <div>
      <div className="card-box">
        <h3>{t.salaryAnalysisTitle}</h3>
        <div className="salary-analysis-grid">
          <div className="stat-card salary-input-card">
            <div className="stat-icon bg-blue">
              <i className="fa-solid fa-money-check-dollar"></i>
            </div>
            <div className="stat-info" style={{ width: "100%" }}>
              <h3>{t.monthlySalaryInput}</h3>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <input
                  type="number"
                  placeholder={t.enterSalary}
                  step="0.01"
                  min="0"
                  value={salaryText}
                  onChange={(e) => changeSalary(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "6px 10px",
                    background: "var(--input-bg)",
                    border: "1px solid var(--border-color)",
                    borderRadius: 6,
                    color: "var(--text-color)",
                  }}
                />
              </div>
            </div>
          </div>
          <StatCard icon="fa-percent" bg="bg-red" label={t.spentFromSalaryLabel} value={`${ratio.toFixed(1)}%`} />
        </div>
      </div>

      <div className="card-box">
        <h3>{t.detailedExpenseAnalysis}</h3>
        <div className="breakdown-list">
          {entries.length === 0 && <p style={{ color: "var(--text-muted)" }}>{t.noExpenses}</p>}
          {entries.map(([key, amount]) => {
            const cat = getCategoryDetails("expense", key, lang);
            const pct = expense > 0 ? (amount / expense) * 100 : 0;
            return (
              <div className="breakdown-item" key={key}>
                <div className="breakdown-info">
                  <span>
                    <i className={`fa-solid ${cat.icon}`} style={{ color: cat.color }}></i> {cat.name}
                  </span>
                  <span>
                    <strong>{money(currency, amount)}</strong> ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${pct}%`, backgroundColor: cat.color }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card-box">
        <h3>{t.reportsSummary}</h3>
        <p style={{ marginBottom: 20, color: "var(--text-muted)" }}>{t.reportsDesc}</p>
        <div style={{ display: "flex", gap: 15, flexWrap: "wrap", alignItems: "center" }}>
          <button className="btn-primary" onClick={exportJSON}>
            <i className="fa-solid fa-file-arrow-down"></i> <span>{t.exportJSON}</span>
          </button>
          <label className="btn-secondary" style={{ cursor: "pointer" }}>
            <i className="fa-solid fa-file-arrow-up"></i> <span>{t.importJSON}</span>
            <input type="file" accept=".json" onChange={importJSON} style={{ display: "none" }} />
          </label>
          <button className="btn-secondary text-red" onClick={clearAll}>
            <i className="fa-solid fa-trash"></i> <span>{t.clearData}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
