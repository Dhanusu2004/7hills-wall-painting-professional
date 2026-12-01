import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="navbar">
    <a className="logo" href="#home" onClick={close}>7<span>HILLS</span></a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
      {open ? <X /> : <Menu />}
    </button>
    <nav className={`nav-links ${open ? "nav-open" : ""}`}>
      <a href="#home" onClick={close}>Home</a>
      <a href="#about" onClick={close}>About</a>
      <a href="#machine" onClick={close}>Machine</a>
      <a href="#gallery" onClick={close}>Gallery</a>
      <a href="#services" onClick={close}>Services</a>
      <a href="#contact" onClick={close}>Contact</a>
      <Link className="dashboard-btn" to="/login" onClick={close}>Admin Login</Link>
    </nav>
  </header>;
}
