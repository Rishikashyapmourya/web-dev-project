import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/Navbar'
import { useSelector, useDispatch } from '@reduxjs/toolkit/query/react'
import { decrement, increment } from './counterSlice'
function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <>
    <Navbar/>
      <div>
        <button onClick={dispatch(decrement())}>-</button>
       count is {count}
       <button onClick={dispatch(increment())}>+</button>
      </div>
     
    </>
  )
}

export default App
