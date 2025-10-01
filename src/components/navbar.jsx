import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.dataset.theme = savedTheme;
  }, []);

  // Update body and localStorage when theme changes
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <nav>
      <div className="nav__bar">
        <a href="#home" onClick={() => setOpen(false)}>
          <span className="logo nav__logo">N</span>
        </a>
        <button className="nav__menu__btn" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      <div>
      <ul className={`nav__links ${open ? "open" : ""}`} id="nav-links">
        <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
        <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
        <li><a href="#projects" onClick={() => setOpen(false)}>Projects</a></li>
        <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        
            <button
  id="theme-toggle"
  onClick={toggleTheme}
  className="theme-toggle-btn"
  
  style={{ border: "none", background: "transparent", cursor: "pointer" }}
>
  <i
    id="theme-icon"
    className={theme === "dark" ? "ri-moon-line" :"ri-sun-line" }
    style={{ fontSize: "1.5rem",   color: theme === "dark" ? "white" : "black" ,  zIndex: 1000 }}
  ></i>
</button>
<li><a href="#contact" onClick={() => setOpen(false)}></a></li>
        <li><a href="#contact" onClick={() => setOpen(false)}></a></li>
      </ul>

      {/* Theme toggle button outside <ul> */}
      
</div>
    </nav>
  );
}
