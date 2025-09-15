import React from 'react'
import { useState } from 'react';
export const State = () => {
    const [message, setMessage] = useState("hello world")
  return (
    <div className='flex flex-col items-center justify-center  h-screen'>
    <div>{message}</div>
    <div className='flex '>
        
        <button className="bg-blue-400 text-white p-2 m-2 border rounded-xl hover:scale-110 transition-transform duration-300 active:scale-95" onClick={()=> setMessage("hey") }>One</button>
        <button className="bg-purple-500 text-white p-2 m-2 border rounded-xl hover:scale-110 active:scale-95" onClick={()=> setMessage("woo") }>Two</button>
        <button className="bg-yellow-500 text-white p-2 m-2 border rounded-xl hover:scale-110 active:scale-95" onClick={()=> setMessage("bye") }>Three</button>
    </div>
    </div>
  )
}
export default State;