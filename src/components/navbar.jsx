import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReorderIcon from "@mui/icons-material/Reorder";
import CloseIcon from "@mui/icons-material/Close";
import "../style/navbar.css";
import logo from "../assets/logo.png"
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

function Navbar({ cart = {} }) {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <nav className="navbar">
      <img src={logo} className="logo" alt="logo" />

      <div className="nav-links desktop">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/contact-us">Contact Us</Link>
        <Link to="/locate-us">Locate Us</Link>
        <Link to="/about">About</Link>

        <Link to="/cart" className="cart-icon">
          <AddShoppingCartIcon />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>

      <button className="mobile-menu-icon" onClick={toggleMenu}>
        <ReorderIcon />
      </button>

      <div className={`mobile-menu ${openMenu ? "open" : ""}`}>
        <button className="close-menu-icon" onClick={toggleMenu}>
          <CloseIcon />
        </button>
        <Link to="/" onClick={toggleMenu}>Home</Link>
        <Link to="/menu" onClick={toggleMenu}>Menu</Link>
        <Link to="/contact-us" onClick={toggleMenu}>Contact Us</Link>
        <Link to="/locate-us" onClick={toggleMenu}>Locate Us</Link>
        <Link to="/about" onClick={toggleMenu}>About</Link>
        <Link to="/cart" onClick={toggleMenu}>Cart</Link>
      </div>
    </nav>
  );
}

export default Navbar;
