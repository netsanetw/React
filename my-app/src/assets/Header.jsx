import React from 'react'

const Header = () => {
  return (
    <div className='bg-orange-200 h-16 flex items-center'>
        <div className='text-orange-500 flex p-2 m-2'>
     <div className='mx-4'>About</div>  
     <div className='mx-4'>Store</div> 
        </div>
        <div className='absolute top-2 right-2 text-orange-400 flex p-2 '>
         <div className='mx-4'>
            Preference
         </div>
         <div className='mx-4'>
          <i className="fa-solid fa-user"></i>
</div>
        </div>
    </div>
  )
}

export default Header