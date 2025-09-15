import React, { useState } from 'react'

const Widget1 = () => {
    const [showIcon,setShowIcon] = useState(false);
  return (
    <div className='bg-green-100 border-green-500 border-1 rounded-lg p-4 m-4 flex flex-col items-center '>
{showIcon ?< i class="fa-solid fa-face-grin text-teal-500 text-3xl"></i>: null}
        <button className='px-4 py-2 text-white bg-teal-500 border rounded-full' 
        onClick={()=> {
            setShowIcon(!showIcon)
        }}
        >
              Click Me
        </button>

    </div>
  )
}

export default Widget1;