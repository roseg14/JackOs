import React, { useState } from "react";

const Navbar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Scheduling", "Contact"];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="logo" onClick={() => setActiveSection("home")}>GERCAN</div>

        <nav className="nav-menu">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => setActiveSection(link)}
              className={activeSection === link ? "active" : ""}
            >
              {link}
            </button>
          ))}
        </nav>

        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>☰</button>
      </div>

      {isOpen && (
        <div className="mobile-nav">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => {
                setActiveSection(link);
                setIsOpen(false);
              }}
              className={activeSection === link ? "active" : ""}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
