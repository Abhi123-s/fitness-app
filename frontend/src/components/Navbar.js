import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>FitnessPro</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/trainers">Trainers</Link></li>
        <li><Link to="/classes">Classes</Link></li>
        <li><Link to="/plans">Plans</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="nav-right">
        {token ? (
          <>
            <Link to="/dashboard" style={{ marginRight: 12, color: "white" }}>Dashboard</Link>
            <button onClick={handleLogout} className="btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: 8, color: "white" }}>Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
