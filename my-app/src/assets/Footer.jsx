import React from 'react'

const Footer = () => {
  return (
    <div className='bg-stone-200 flex h-14 border border-stone-300 items-center'>
        <div className='absolute left-2'>footer</div>
  <div className='absolute left-1/2 transform -translate-x-1/2'>footer center</div>
        <div className='absolute right-2'>fotter</div>
    </div>
  )
}

export default Footer