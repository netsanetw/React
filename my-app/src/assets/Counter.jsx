import React, { useState } from 'react'

export const Counter = () => {
  const  [count,setCount] = useState(0);
  return (
    <div className='flex justify-center items-center'>
        <button className='bg-green-400 text-white text-2xl  border-1 border-green-700 w-14 m-4'
       onClick={() => count > 0 && setCount(count - 1)}

        >
       -
        </button>
        <div className='text-2xl text-neutral-500'>
           {count}
        </div>
        <button className='bg-red-400 text-2xl text-white border-1 border-red-700 w-14 m-4'
        onClick={()=> setCount(count + 1)}
        
        >
     +
        </button>
    </div>
  )
}
export default Counter;
