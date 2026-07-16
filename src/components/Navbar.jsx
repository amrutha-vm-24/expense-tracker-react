import "./../styles/navbar.css";

function Navbar() {
  return (
    <nav className="custom-navbar">

      <div className="logo">
        Expense Tracker
      </div>

      <div className="user-section">

        <span className="user-name">
          Welcome, Amrutha
        </span>

        <button className="btn btn-danger logout-btn">
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;