"use client"
import { SessionProvider } from "next-auth/react" //yha isko import kiya hy 

import React from 'react'

const sessionWrapper = ({children}) => {
  return (
    <div>
      < SessionProvider>{children}</SessionProvider> //yha SessionProvider se body ko rape kiya hy 
      
      
    </div>
  )
}

export default sessionWrapper
