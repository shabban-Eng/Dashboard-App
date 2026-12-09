import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from "chart.js";
import { Bar } from "react-chartjs-2";
import { getCategoryDetails } from "../data/categories";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function ExpenseChart({ byKey, lang, label, theme }) {
  const keys = Object.keys(byKey);
  const details = keys.map((k) => getCategoryDetails("expense", k, lang));
  const data = {
    labels: details.map((d) => d.name),
    datasets: [
      {
        label,
        data: keys.map((k) => byKey[k]),
        backgroundColor: details.map((d) => d.color),
        borderRadius: 6,
      },
    ],
  };
  const grid = theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.08)";
  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: grid }, ticks: { color: "#9ca3af" } },
      y: { grid: { display: false }, ticks: { color: "#9ca3af" } },
    },
  };
  return (
    <div className="chart-container">
      <Bar data={data} options={options} />
    </div>
  );
}
