import { Link } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h4 className="sidebar-title">
        Menu
      </h4>

      <ul className="nav flex-column">

        <li className="nav-item">
          <Link className="nav-link" to="/dashboard">
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/income">
            Income
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/expense">
            Expense
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/categories">
            Categories
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/reports">
            Reports
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/profile">
            Profile
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;