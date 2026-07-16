import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "../styles/chart.css";

const data = [
  { name: "Food", value: 5000 },
  { name: "Shopping", value: 3000 },
  { name: "Travel", value: 2000 },
  { name: "Medical", value: 1000 },
  { name: "Others", value: 1500 },
];

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AF19FF",
];

function PieChartComponent() {
  return (
    <div className="chart-card">

      <h4>Expense by Category</h4>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={90}
            dataKey="value"
            label
          >

            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default PieChartComponent;