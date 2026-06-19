"use client"
import { useState, useEffect } from "react";

export default function Home() {
  const [count, setCount] = useState(0)
  return (
  <div>
    i am  a components {count}

    <button onClick={()=> setCount(count +1 )}> Tap And Count </button>
  
  </div>
  );
}
