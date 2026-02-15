import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../image/safhonimage.jpg";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="top-navbar">
      {/* Left: Logo */}
      <div
        className="navbar-left"
        onClick={() => navigate("/dashboard/admin")}
        title="Admin Dashboard"
      >
        <img src={logo} alt="Logo" className="navbar-logo" />
        <div className="navbar-brand">
          <span className="brand-name">Saathaihum</span>
          <span className="brand-sub">FOUNDATION</span>
        </div>
      </div>

      {/* Center: Empty for admin (keeps layout balanced) */}
      <div className="navbar-center" />

      {/* Right: Profile */}
      <div className="navbar-right">
        <div
          className="profile-circle"
          onClick={() => navigate("/dashboard/admin/profile")}
          title="Profile"
        >
          S
        </div>
      </div>
    </header>
  );
};

export default Navbar;