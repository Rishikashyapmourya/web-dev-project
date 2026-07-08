"use client"
import React from 'react'

const about = () => {
  return (
    <div className=' container'>

      <h1> this is about me </h1>
      <p> hy i am good boy </p>
    
        {/* isko style jsx kehte hy style ke liye usehoti hy  jab bhi aap style jsx ka use kare to aapka component client componet hona chahiye
         app isko global bhi kar sakte hy  jis se css pure page per apply hogi 
         EX= <style jsx global>{`
        .container{
        background-color:red;
        color:black;
        }
        `}
        or kis perticuler element ki style keliye style jsx ko usekarte hy 
*/}

      <style jsx>{`
        .container{
        background-color:red;
        color:black;

        }
        
        
        `}

      </style>

    </div>
  )
}

export default about
