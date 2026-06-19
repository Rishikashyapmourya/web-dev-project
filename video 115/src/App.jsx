import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter } from 'react-router-dom'
import home from './components/home'
import login from './components/login'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<home/>
    },
    {
      path:"/login",
      element:<login/>
    },
  ])

  return (
    <>
    <div> hii welcome to my page</div>
    <Navbar/>
      
    </>
  )
}

export default App
