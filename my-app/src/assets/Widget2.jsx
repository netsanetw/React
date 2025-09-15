import React from 'react'
import { useState } from 'react';

const Widget2 = () => {
 const [toggleColor,setToggleColor] = useState(false);
      
      return (
        <div className='bg-blue-100 border-blue-500 rounded-lg p-4 m-4 flex flex-col items-center border-1'>
            <button className={`px-4 py-2 text-white  border rounded-full ${toggleColor?"bg-orange-500":"bg-blue-500"}`} 
            onClick={()=> {
                setToggleColor(!toggleColor)
            }}
            >
                  Click Me
            </button>
    
        </div>
  )
}

export default Widget2