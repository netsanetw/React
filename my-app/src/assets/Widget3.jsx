import React, { useState } from 'react'

const Widget3 = () => {
    const [showIcon,setShowIcon] = useState(false);
  return (
    <div className='bg-purple-100 border-purple-500 border-1 rounded-lg p-4 m-4 flex flex-col items-center '>
{showIcon ?<i class="fa-solid fa-poop text-purple-500 text-3xl"></i>
: null}
        <button className='px-4 py-2 text-white bg-purple-500 border rounded-full' 
        onClick={()=> {
            setShowIcon(!showIcon)
        }}
        >
              Click Me
        </button>

    </div>
  )
}

export default Widget3;