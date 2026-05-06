import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex gap-2">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/dashboard" className={linkClass}>Dashboard</Link>
          <Link to="/properties" className={linkClass}>Properties</Link>
          <Link to="/myProperties" className={linkClass}>My Properties</Link>
          <Link to="/addProperty" className={linkClass}>Add Property</Link>
          <Link to="/login" className={linkClass}>Login</Link>
          <Link to="/register" className={linkClass}>Register</Link>
        </nav>
  )
}

export default Navbar