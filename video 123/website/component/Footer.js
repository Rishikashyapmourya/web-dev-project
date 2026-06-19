import React from 'react'

const Footer = () => {
  return (
    <footer className='flex justify-around bg-slate-800 text-white py-4'>
      <div className='text-center'> Copyright &copy; Facebook | All rights reseved</div>
      <ul className='flex gap-2 taxt-sm'>
        <a href='/'><li className='taxt-xs'>Home</li></a>
        <a href='/'><li className='taxt-xs'>About</li></a>
        <a href='/'><li className='taxt-xs'>Contact</li></a>

      </ul>
    </footer>
  )
}

export default Footer
