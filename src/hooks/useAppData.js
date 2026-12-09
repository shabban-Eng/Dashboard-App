import { useEffect, useState } from "react";
import { loadData, saveData } from "../utils/storage";

export default function useAppData() {
  const [settings, setSettings] = useState(() => loadData().settings);
  const [transactions, setTransactions] = useState(() => loadData().transactions);

  // حفظ فوري عند أي تغيير
  useEffect(() => {
    saveData({ settings, transactions });
  }, [settings, transactions]);

  return {
    settings,
    transactions,
    updateSettings: (patch) => setSettings((s) => ({ ...s, ...patch })),
    addTransaction: (tx) => setTransactions((l) => [tx, ...l]),
    updateTransaction: (i, tx) =>
      setTransactions((l) => l.map((x, j) => (j === i ? tx : x))),
    deleteTransaction: (i) => setTransactions((l) => l.filter((_, j) => j !== i)),
    clearTransactions: () => setTransactions([]),
    importData: (parsed) => {
      if (!parsed || !Array.isArray(parsed.transactions)) return false;
      setTransactions(parsed.transactions);
      if (parsed.settings) setSettings((s) => ({ ...s, ...parsed.settings }));
      return true;
    },
  };
}
