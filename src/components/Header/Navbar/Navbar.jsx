import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ activeMenu }) {
  return (
    <nav
      className={`navbar-inner-menu-sec ${activeMenu ? "active-menu-responsive" : ""}`}
    >
      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/"
      >
        Home
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/new-vehicles"
      >
        New Vehicles
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/used-vehicles"
      >
        Used Vehicles
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/service"
      >
        Service
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/parts"
      >
        Parts
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/financial-services"
      >
        Financial Services
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "active-nav-link" : "")}
        to="/contact"
      >
        Contact Us
      </NavLink>
    </nav>
  );
}
