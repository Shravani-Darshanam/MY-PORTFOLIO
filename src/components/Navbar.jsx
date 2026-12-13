import { useState } from "react";

export const nav = [
  { id: "home", label: "Home" }, { id: "about", label: "About" },
  { id: "projects", label: "Projects" }, { id: "skills", label: "Skills" }, { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ active, progress }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container nav-inner">
        <a href="#home" className="logo">&lt;SD /&gt;</a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : ""} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
      </div>
    </header>
  );
}