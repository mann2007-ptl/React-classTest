import React from 'react'
import { Link } from "react-router-dom"

export default function Navbar() {
    return (

        <div className="nav">
<h2>Movie App</h2>
<div>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>
      </div>
        </div>
    )
}
