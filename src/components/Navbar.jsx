import React from 'react'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
      
      <h1 className="text-xl font-bold">Internify.</h1>

      <div className="hidden md:flex gap-6 text-sm">
        <p className="cursor-pointer">Internships</p>
        <p className="cursor-pointer">About us</p>
      </div>

      <button className="bg-blue-500 text-white px-4 py-1 rounded">
        Login
      </button>
    </div>
  )
}

export default Navbar