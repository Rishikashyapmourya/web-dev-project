import React from 'react'
import { createBrowserRouter } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <nav>
        <ul>
            <a href="/home"><li>Home</li></a>
            <a href="/login"><li>login</li></a>
            <a href="/"><li>Contact Us</li></a>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
