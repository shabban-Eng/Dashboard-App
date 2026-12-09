export const STORAGE_KEY = "masroufi_single_user_data_v4";

export const DEFAULT_SETTINGS = {
  userName: "user",
  monthlySalary: 0,
  currency: "$",
  lang: "ar",
  theme: "dark",
};

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { settings: { ...DEFAULT_SETTINGS }, transactions: [] };
    const parsed = JSON.parse(raw);
    const s = parsed.settings || {};
    return {
      settings: {
        userName: s.userName || DEFAULT_SETTINGS.userName,
        monthlySalary: s.monthlySalary || 0,
        currency: s.currency || DEFAULT_SETTINGS.currency,
        lang: s.lang || DEFAULT_SETTINGS.lang,
        theme: s.theme || DEFAULT_SETTINGS.theme,
      },
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    };
  } catch {
    return { settings: { ...DEFAULT_SETTINGS }, transactions: [] };
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Error saving to localStorage", e);
  }
}
