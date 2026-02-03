import { Link } from "react-router-dom";
import { LayoutDashboard, LogIn, UserPlus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">

        <Link to="/" className="text-3xl font-bold tracking-wide text-white">
          MERN PRO
        </Link>

        <ul className="nav-menu nav-center">
          <li>
            <Link to="/login" className="nav-link">
              <LogIn size={18} /> Login
            </Link>
          </li>

          <li>
            <Link to="/register" className="nav-link">
              <UserPlus size={18} /> Register
            </Link>
          </li>

          <li>
            <Link to="/dashboard" className="nav-link">
              <LayoutDashboard size={18} /> Dashboard
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}
