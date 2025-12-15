import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2 className="logo">Blogify ✍️</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/write">Write</Link>
      </div>
    </div>
  );
}
