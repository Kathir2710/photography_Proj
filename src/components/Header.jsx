import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Header.css'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="logo">📸 Studiowalah</div>
      <nav className={`nav ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
        <Link to="/doorstep-booking" onClick={() => setMenuOpen(false)}>Doorstep Booking</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
      </nav>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
    </header>
  )
}

export default Header
