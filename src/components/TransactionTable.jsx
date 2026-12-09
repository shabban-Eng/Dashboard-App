import { useState } from "react";
import { getCategoryDetails } from "../data/categories";
import { formatDate, money } from "../utils/format";

export default function TransactionTable({ t, lang, currency, transactions, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const q = search.toLowerCase();
  const rows = transactions
    .filter((tx) => {
      const cat = getCategoryDetails(tx.type, tx.categoryKey, lang);
      const matchSearch = tx.desc.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q);
      return matchSearch && (filter === "all" || tx.type === filter);
    })
    .sort((a, b) => {
      if (sort === "newest") return new Date(b.date) - new Date(a.date);
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "highest") return b.amount - a.amount;
      return a.amount - b.amount;
    });

  return (
    <div className="card-box">
      <div className="table-header-flex">
        <h3>{t.historyTitle}</h3>
        <div className="filter-controls">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">{t.filterAll}</option>
            <option value="income">{t.incomeOpt}</option>
            <option value="expense">{t.expenseOpt}</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">{t.sortNewest}</option>
            <option value="oldest">{t.sortOldest}</option>
            <option value="highest">{t.sortHighest}</option>
            <option value="lowest">{t.sortLowest}</option>
          </select>
        </div>
      </div>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t.thDesc}</th>
              <th>{t.thCategory}</th>
              <th>{t.thDate}</th>
              <th>{t.thAmount}</th>
              <th>{t.thType}</th>
              <th>{t.thActions}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((tx) => {
              const index = transactions.indexOf(tx);
              const cat = getCategoryDetails(tx.type, tx.categoryKey, lang);
              const isIncome = tx.type === "income";
              return (
                <tr key={index}>
                  <td>
                    <strong>{tx.desc}</strong>
                  </td>
                  <td>
                    <span className="category-tag">
                      <i className={`fa-solid ${cat.icon}`} style={{ color: cat.color }}></i>{" "}
                      {cat.name}
                    </span>
                  </td>
                  <td className="date-cell">{formatDate(tx.date, lang)}</td>
                  <td className={isIncome ? "text-green" : "text-red"}>
                    {isIncome ? "+" : "-"}
                    {money(currency, tx.amount)}
                  </td>
                  <td>
                    <span className={`badge ${isIncome ? "badge-income" : "badge-expense"}`}>
                      {isIncome ? t.incomeOpt : t.expenseOpt}
                    </span>
                  </td>
                  <td>
                    <button type="button" className="action-btn" title={t.edit} onClick={() => onEdit(index)}>
                      <i className="fa-solid fa-pen"></i>
                    </button>
                    <button
                      type="button"
                      className="action-btn text-red"
                      title={t.delete}
                      onClick={() => onDelete(index)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {transactions.length === 0 && <p className="empty-state">{t.emptyState}</p>}
    </div>
  );
}
