import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">
        🌾 Kisan<span>Credit</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Home
        </NavLink>
        <NavLink to="/apply"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Apply
        </NavLink>
        <NavLink to="/ai-scoring"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          AI Scoring
        </NavLink>
        <NavLink to="/dashboard"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Dashboard
        </NavLink>
      </div>
    </nav>
  );
}