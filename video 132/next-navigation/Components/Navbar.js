"use client"
import React from 'react'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const Pathname = usePathname()
  return (
    <div>
     <div> Navbar</div>
     <div> you are inside {Pathname}</div>
    </div>
  )
}

export default Navbar
