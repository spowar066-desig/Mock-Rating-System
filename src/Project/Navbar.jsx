import gsap from 'gsap'
import React, { useEffect, useState } from 'react'
import { IoMenu } from 'react-icons/io5'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setMenuOpen(!menuOpen);
  };

  const goToLogin = () => {
    navigate("/trainerLogin");
    setMenuOpen(false);
  };

  const goToRegister = () => {
    navigate("/trainerRegister");
    setMenuOpen(false);
  };

  return (
    <nav 
      className="navbar px-4 position-sticky top-0 shadow-lg d-flex justify-content-between"
      style={{
        zIndex: 2000,
        background: "linear-gradient(90deg, #0d0d0d, #1a1a1a, #232323, #1a1a1a)"
      }}
    >
      {/* LOGO SECTION */}
      <div className="d-flex align-items-center">
        <span className="text-light fw-bold fs-3" style={{ letterSpacing: "1px" }}>
          Skill<span className="text-warning">Tracker</span>
        </span>
      </div>

      {/* NAV LINKS + MENU */}
      <div className="d-flex gap-4 align-items-center">

        {[
          { to: "/", label: "Home" },
          { to: "/sql", label: "SQL" },
          { to: "/reacts", label: "React" },
          { to: "/webtech", label: "WebTech" },
          { to: "/java", label: "Java" },
          { to: "/python", label: "Python" },
          { to: "/testing", label: "Testing" },
        ].map((item, i) => (
          <NavLink
            key={i}
            to={item.to}
            className={({ isActive }) =>
              `text-light fw-semibold nav-link px-2 ${
                isActive ? "text-warning border-bottom border-warning" : ""
              }`
            }
            style={{ 
              textDecoration: "none",
              transition: "0.3s",
              fontSize: "17px"
            }}
          >
            {item.label}
          </NavLink>
        ))}

        {/* Menu Icon */}
        <IoMenu 
          size={32}
          color="#ffffff"
          style={{ cursor: "pointer" }}
          onClick={handleMenuClick}
          className="ms-2"
        />

        {/* Dropdown Menu */}
        {menuOpen && (
          <div 
            className="p-3 bg-light rounded-3 shadow-lg position-absolute mt-4"
            style={{ right: 20, top: 60, width: "180px" }}
          >
            <button className="btn btn-primary mb-2 w-100" onClick={goToLogin}>
              Trainer Login
            </button>
            <button className="btn btn-dark w-100" onClick={goToRegister}>
              Trainer Register
            </button>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
