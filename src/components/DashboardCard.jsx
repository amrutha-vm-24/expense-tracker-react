import "../styles/dashboardCard.css";

function DashboardCard({ title, amount, color }) {
  return (
    <div className="dashboard-card">
      <h5>{title}</h5>
      <h2 style={{ color }}>{amount}</h2>
    </div>
  );
}

export default DashboardCard;