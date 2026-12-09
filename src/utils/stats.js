import { getCategoryDetails } from "../data/categories";

// يحسب إجمالي الدخل والمصاريف، ومجموع المصاريف لكل تصنيف
export function getTotals(transactions) {
  let income = 0;
  let expense = 0;
  const byKey = {};
  transactions.forEach((t) => {
    const amt = Number(t.amount) || 0;
    if (t.type === "income") {
      income += amt;
    } else {
      expense += amt;
      const key = getCategoryDetails("expense", t.categoryKey, "en").key;
      byKey[key] = (byKey[key] || 0) + amt;
    }
  });
  return { income, expense, byKey };
}
