import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const [scroll, setScroll] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Choose logo based on transparent/scrolled state
  const logoSrc = "/Images/Aura.webp";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${scroll || !isHomePage ? "bg-white shadow-md" : "bg-transparent"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        
        {/* Logo */}
        <div>
        <Link to="/" className="flex items-center">
          <img
            src={logoSrc}
            alt="Aura Business Consulting Logo"
            className="h-56 w-56 object-contain transition-all duration-300 ml-24"
          />
        </Link>
        </div>

        {/* Desktop Menu */}
        <div
          className={`hidden md:flex items-center space-x-8 font-medium
          ${scroll || !isHomePage ? "text-gray-800" : "text-white"}
          `}
        >
          <NavLink to="/" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>Home</NavLink>
          <NavLink to="/aboutus" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>About Us</NavLink>
          <NavLink to="/services" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>Services</NavLink>
          <NavLink to="/industries" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>Industries</NavLink>
          <NavLink to="/testimonials" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>Testimonials</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `hover:text-blue-500 transition ${isActive ? "text-blue-500" : ""}`}>Contact Us</NavLink>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className={`${scroll || !isHomePage ? "text-gray-900" : "text-white"}`}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4 font-medium">
          <NavLink to="/" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>Home</NavLink>
          <NavLink to="/aboutus" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>About</NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>Services</NavLink>
          <NavLink to="/industries" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>Industries</NavLink>
          <NavLink to="/testimonials" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>Testimonials</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className={({ isActive }) => `block hover:text-blue-500 ${isActive ? "text-blue-500" : "text-gray-800"}`}>Contact</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
