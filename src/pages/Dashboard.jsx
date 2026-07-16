import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import TransactionTable from "../components/TransactionTable";
import PieChartComponent from "../components/PieChartComponent";
import BarChartComponent from "../components/BarChartComponent";

function Dashboard() {
  return (
    <div className="container-fluid">

      <div className="row">

        {/* Sidebar */}
        <div className="col-md-2 p-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-md-10 p-0">

          <Navbar />

          <div className="container mt-4">

            <h2 className="mb-4">Dashboard</h2>

            <div className="row">

              <div className="col-md-4">
                <DashboardCard
                  title="Total Income"
                  amount="₹50,000"
                  color="green"
                />
              </div>

              <div className="col-md-4">
                <DashboardCard
                  title="Total Expense"
                  amount="₹30,000"
                  color="red"
                />
              </div>

              <div className="col-md-4">
                <DashboardCard
                  title="Balance"
                  amount="₹20,000"
                  color="#0d6efd"
                />
              </div>

            </div>

            <TransactionTable />

            <div className="row mt-4">

              <div className="col-md-6">
                <PieChartComponent />
              </div>

              <div className="col-md-6">
                <BarChartComponent />
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;