
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ChartAnalytics() {
  const data = {
    labels: ["Biohazard", "Chemical", "Sharps", "Other"],
    datasets: [
      {
        label: "Waste (kg)",
        data: [30, 40, 50, 30],
        backgroundColor: "rgba(59, 130, 246, 0.6)",
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-bold mb-2">Waste Trends</h3>
      <Bar data={data} />
    </div>
  );
}
