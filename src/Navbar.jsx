import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import "./header.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div>
      <header className="header">
        <div className="logo">
          <Link className="link" to="/">
            <h2>Logo</h2>
          </Link>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <ul>
            <li>
              <NavLink
                className="link"
                to="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className="link"
                to="/about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                className="link"
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                className="link"
                to="/college"
                onClick={() => setMenuOpen(false)}
              >
                College
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet></Outlet>
    </div>
  );
};

export default Navbar;
