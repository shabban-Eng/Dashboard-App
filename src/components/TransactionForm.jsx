import { useEffect, useRef, useState } from "react";
import { categoriesConfig } from "../data/categories";
import { todayStr } from "../utils/format";

const emptyForm = () => ({
  desc: "",
  amount: "",
  type: "expense",
  categoryKey: categoriesConfig.expense[0].key,
  date: todayStr(),
});

export default function TransactionForm({ t, lang, editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const cardRef = useRef(null);

  // عند بدء التعديل نملأ النموذج، وعند الانتهاء نفرّغه
  useEffect(() => {
    setError("");
    if (editing) {
      setForm({
        desc: editing.desc,
        amount: String(editing.amount),
        type: editing.type,
        categoryKey: editing.categoryKey,
        date: editing.date,
      });
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setForm(emptyForm());
    }
  }, [editing]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const changeType = (type) =>
    setForm((f) => ({ ...f, type, categoryKey: categoriesConfig[type][0].key }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const desc = form.desc.trim();
    const amount = parseFloat(form.amount);
    if (!desc) return setError(t.errDesc);
    if (isNaN(amount) || amount <= 0) return setError(t.errAmount);
    if (!form.date) return setError(t.errDate);
    setError("");
    onSubmit({ desc, amount, type: form.type, categoryKey: form.categoryKey, date: form.date });
    setForm(emptyForm());
  };

  return (
    <div className="card-box form-card" ref={cardRef}>
      <h3>{editing ? t.editTransactionTitle : t.addTransactionTitle}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>{t.description}</label>
            <input
              type="text"
              placeholder={t.descPlaceholder}
              value={form.desc}
              onChange={(e) => set("desc", e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>{t.amount}</label>
            <input
              type="number"
              placeholder="0.00"
              step="0.01"
              min="0.01"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>{t.type}</label>
            <select value={form.type} onChange={(e) => changeType(e.target.value)}>
              <option value="expense">{t.expense}</option>
              <option value="income">{t.income}</option>
            </select>
          </div>
          <div className="form-group">
            <label>{t.category}</label>
            <select value={form.categoryKey} onChange={(e) => set("categoryKey", e.target.value)}>
              {categoriesConfig[form.type].map((c) => (
                <option key={c.key} value={c.key}>
                  {c[lang]}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>{t.date}</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              required
            />
          </div>
          <div className="form-group form-btn-group">
            <button type="submit" className="btn-primary">
              {editing ? t.update : t.add}
            </button>
            {editing && (
              <button type="button" className="btn-secondary" onClick={onCancel}>
                {t.cancel}
              </button>
            )}
          </div>
        </div>
      </form>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
