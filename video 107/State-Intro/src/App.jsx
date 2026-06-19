import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(10)

  return (
    <>
      <h1> this is {count}</h1>
      <button onClick={()=>{setCount(count+1)}}> update counts </button>
    </>
  )
}

export default App
