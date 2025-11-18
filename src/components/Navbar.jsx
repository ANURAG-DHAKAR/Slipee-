import React, { useState } from "react";
import './Navbar.css'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img
          className="logo-img"
          src="slipee-logo-removebg-preview.png"
          alt="Slipee Logo"
        />
      </div>

      {/* Hamburger Menu Button */}
      <div
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Shop</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
        <li><button className="login-btn">Login</button></li>
      </ul>
    </nav>
  );
}
