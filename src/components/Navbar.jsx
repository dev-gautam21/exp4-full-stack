import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <nav className="navbar px-4 py-3">
      <div className="container d-flex justify-content-between align-items-center">
        <h5 className="fw-bold m-0">Gautam Portfolio</h5>

        <div className="d-flex gap-4 align-items-center">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/analytics">Analytics</Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
