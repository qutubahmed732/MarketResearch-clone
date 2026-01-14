"use client"
import { useState } from "react"
export default function Faa() {

  const [open, setOpen] = useState(false)

  function Transition() {
    setOpen(!open)
  }

  return (
    <button 
      onClick={Transition}
      className="flex flex-col justify-center border gap-1.5 mx-auto mt-10 p-2 hover:bg-gray-200 rounded cursor-pointer"
    >
      <span 
        className={`w-6 h-0.5 bg-black transition-all duration-300 origin-center ${
          open ? "rotate-45 translate-y-2" : "rotate-0 translate-y-0"
        }`}
      />
      <span 
        className={`w-6 h-0.5 bg-black transition-all duration-300 ${
          open ? "opacity-0 scale-0" : "opacity-100 scale-100"
        }`}
      />
      <span 
        className={`w-6 h-0.5 bg-black transition-all duration-300 origin-center ${
          open ? "-rotate-45 -translate-y-2" : "rotate-0 translate-y-0"
        }`}
      />
    </button>
  )
}