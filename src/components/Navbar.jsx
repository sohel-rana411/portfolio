import { useState } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo.jsx";
import { navLinks, profile } from "../data/portfolioData.js";

export default function Navbar({ activeId, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo">
          <Logo />
          <span>{profile.name}</span>
        </a>

        <nav className={`navbar__links ${menuOpen ? "is-open" : ""}`} aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeId === link.id ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a className="btn btn--neon btn--sm navbar__hire" href="#contact">
            Hire Me
          </a>
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <button
            className="icon-btn navbar__burger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
