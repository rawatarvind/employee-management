import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function EmployeeDepartmentChart({ data }) {
  const chartData = {
    labels: data.map((item) => item.name),
    datasets: [
      {
        label: "Employees",
        data: data.map((item) => Number(item.count)),
      },
    ],
  };

  return (
    <div className="card mt-4">
      <div className="card-header">
        Employees by Department
      </div>

      <div className="card-body">
        <Bar data={chartData} />
      </div>
    </div>
  );
}
