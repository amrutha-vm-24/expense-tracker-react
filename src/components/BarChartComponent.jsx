import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "../styles/chart.css";

const data = [
  {
    month: "Jan",
    income: 40000,
    expense: 20000,
  },
  {
    month: "Feb",
    income: 35000,
    expense: 18000,
  },
  {
    month: "Mar",
    income: 50000,
    expense: 30000,
  },
  {
    month: "Apr",
    income: 42000,
    expense: 25000,
  },
];

function BarChartComponent() {
  return (
    <div className="chart-card">

      <h4>Monthly Income vs Expense</h4>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="income"
            fill="#198754"
          />

          <Bar
            dataKey="expense"
            fill="#dc3545"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default BarChartComponent;