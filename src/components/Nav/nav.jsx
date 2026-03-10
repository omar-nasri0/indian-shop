import React, { useState, useEffect } from "react";

import "./nav.css";
import logo from './../../assets/logo.png'
import { Link } from "react-router-dom";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };


  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? "blur-background" : ""}`}>
      <div className="nav-logo">
        <img src={logo} alt="" />
        </div>
      <ul className={`nav-links ${isMenuOpen ? "open" : ""}`}>
        <li><Link to={'/'}>Home</Link></li>
        <li><Link to={'/Shop'}>Shop</Link></li>
        <li><Link to={'/Blog'}>Blog</Link></li>
        <li><Link to={'/About'}>About</Link></li>
        <li><Link to={'/Contact'}>Contact</Link></li>
        <li><a href="#login" className="login">Log In</a></li>
        <li><button className="create-account">Create Account</button></li>
      </ul>
      <div className="burger-menu" onClick={toggleMenu}>
        menu
      </div>
    </nav>
  );
};

export default Nav;