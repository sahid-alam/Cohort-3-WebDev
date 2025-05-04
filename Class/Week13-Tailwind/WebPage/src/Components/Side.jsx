import React from 'react'
import {Home, Users, CreditCard, Settings} from 'lucide-react'

const Side = ({isOpen}) => {
    const navItems =  [
        { icon: <Home />, label: "Home" },
        { icon: <Users />, label: "Webinars" },
        { icon: <CreditCard />, label: "Billing" },
        { icon: <Users />, label: "User Management" },
        { icon: <Settings />, label: "Settings" },
    ]
  return (
    <div 
      className={`bg-white dark:bg-black h-screen p-4 fixed top-0 left-0 transition-all duration-300 ${ isOpen ? "w-64" : "w-16"}`}>
      <div 
        className='flex flex-col gap-3 mt-8'>
        {navItems.map((e, index) => (
          <div 
            key={index}
            className="flex items-center gap-3 cursor-pointer transition-all ease-in-out duration-300 hover:bg-slate-200 rounded-xl p-2 hover:text-blue-800">
            {e.icon}
            {isOpen && <span>{e.label}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

export { Side }
