import React from 'react'
import { NavLink } from 'react-router-dom'
import {NavbarData} from '../data/navbar'

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-[60px] flex justify-center items-center bg-gray-800 gap-x-5 z-50">
      <NavLink 
          to="/"
          end // Only match exact path for home
          className={({ isActive }) => 
            `px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              isActive 
                ? 'bg-gray-200 text-black hover:bg-gray-200'
                : 'text-white'
            }`
          }
        >
          Home
        </NavLink>
        
        <NavLink 
          to="/pastes"
          className={({ isActive }) => 
            `px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              isActive 
                ? 'bg-gray-200 text-black hover:bg-gray-200' 
                : 'text-white' 
            }`
          }
        >
          Paste
        </NavLink>
    </div>
  )
}

export default Navbar