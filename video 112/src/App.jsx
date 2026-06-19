import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [name, setName] = useState("rishi")
  const [form, setForm] = useState({email:"" , phone:""})


  const handleClick = () => {
    alert("hey i am click")
  }
  const handleMouseOver = () => {
    alert("hey i am  red click")
  }
  const handleChange = (e) => {
    // setName(e.target.value)
    setForm(e.target.name)
  }
  return (
    <>

      <div className="button">
        <button onClick={handleClick}>click me </button>
      </div>

      {/* <div className="red" onMouseOver={handleMouseOver}
        i am red dev >
      </div> */}

      <input type="text"  name='email' value={form.email} onChange={handleChange} />
      <input type="text"  name='phone' value={form.phone} onChange={handleChange} />
    </>
  )
}

export default App
