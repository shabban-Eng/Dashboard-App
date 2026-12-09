import { useMemo, useState } from "react";
import StatCard from "./StatCard";
import TransactionForm from "./TransactionForm";
import TransactionTable from "./TransactionTable";
import ExpenseChart from "./ExpenseChart";
import { getTotals } from "../utils/stats";
import { money } from "../utils/format";

export default function HomeTab({ t, data }) {
  const { settings, transactions } = data;
  const { currency, lang, theme } = settings;
  const [editIndex, setEditIndex] = useState(-1);
  const { income, expense, byKey } = useMemo(() => getTotals(transactions), [transactions]);

  const handleSubmit = (tx) => {
    if (editIndex === -1) data.addTransaction(tx);
    else data.updateTransaction(editIndex, tx);
    setEditIndex(-1);
  };

  const handleDelete = (index) => {
    if (!window.confirm(t.confirmDelete)) return;
    data.deleteTransaction(index);
    setEditIndex(-1);
  };

  return (
    <div>
      <div className="stats-grid">
        <StatCard icon="fa-receipt" bg="bg-purple" label={t.txCount} value={transactions.length} />
        <StatCard icon="fa-wallet" bg="bg-blue" label={t.totalBalance} value={money(currency, income - expense)} />
        <StatCard icon="fa-arrow-trend-up" bg="bg-green" label={t.totalIncome} value={`+${money(currency, income)}`} color="#10b981" />
        <StatCard icon="fa-arrow-trend-down" bg="bg-red" label={t.totalExpense} value={`-${money(currency, expense)}`} color="#ef4444" />
      </div>

      <TransactionForm
        t={t}
        lang={lang}
        editing={editIndex === -1 ? null : transactions[editIndex]}
        onSubmit={handleSubmit}
        onCancel={() => setEditIndex(-1)}
      />

      <div className="bottom-grid">
        <TransactionTable
          t={t}
          lang={lang}
          currency={currency}
          transactions={transactions}
          onEdit={setEditIndex}
          onDelete={handleDelete}
        />
        <div className="card-box">
          <h3>{t.chartTitle}</h3>
          <ExpenseChart byKey={byKey} lang={lang} label={t.amount} theme={theme} />
        </div>
      </div>
    </div>
  );
}
