import React from 'react'

const QuoteBox3 = (props) => {
   const {quote} = props
  return (
    <div className='flex flex-col m-8'>
        <div className='bg-red-400 p-8 text-red-200 text-lg rounded-t-lg w-[650px]'>
        {quote.text}
        </div>
        <div className='flex flex-col items-center p-4 border rounded-b-lg bg-red-100 border-red-300 w-[320px]'>
            
        <div className='text-xl text-red-700'>
            {quote.author}
        </div>
        <div className='text-red-500'>
               {quote.bio} 
            </div>
        </div>
    </div>
  )
}

export default QuoteBox3