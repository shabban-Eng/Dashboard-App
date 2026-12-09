export const categoriesConfig = {
  expense: [
    {
      key: "food",
      ar: "طعام وشرب",
      en: "Food & Drinks",
      icon: "fa-utensils",
      color: "#f59e0b",
    },
    {
      key: "shopping",
      ar: "تسوق",
      en: "Shopping",
      icon: "fa-bag-shopping",
      color: "#ec4899",
    },
    {
      key: "transport",
      ar: "مواصلات",
      en: "Transport",
      icon: "fa-car",
      color: "#3b82f6",
    },
    {
      key: "bills",
      ar: "فواتير خدمات",
      en: "Utilities & Bills",
      icon: "fa-file-invoice-dollar",
      color: "#ef4444",
    },
    {
      key: "entertainment",
      ar: "ترفيه",
      en: "Entertainment",
      icon: "fa-gamepad",
      color: "#8b5cf6",
    },
    {
      key: "other",
      ar: "أخرى",
      en: "Other",
      icon: "fa-ellipsis",
      color: "#64748b",
    },
  ],
  income: [
    {
      key: "salary",
      ar: "راتب",
      en: "Salary",
      icon: "fa-money-bill-wave",
      color: "#10b981",
    },
    {
      key: "freelance",
      ar: "عمل حر",
      en: "Freelance",
      icon: "fa-laptop-code",
      color: "#06b6d4",
    },
    { key: "gift", ar: "هدية", en: "Gift", icon: "fa-gift", color: "#f43f5e" },
    {
      key: "investment",
      ar: "استثمار",
      en: "Investment",
      icon: "fa-chart-line",
      color: "#84cc16",
    },
    {
      key: "other_inc",
      ar: "أخرى",
      en: "Other",
      icon: "fa-coins",
      color: "#64748b",
    },
  ],
};

export function getCategoryDetails(type, key, lang) {
  const list = categoriesConfig[type] || categoriesConfig.expense;
  const found = list.find((c) => c.key === key) || list[0];
  return { key: found.key, name: found[lang], icon: found.icon, color: found.color };
}
