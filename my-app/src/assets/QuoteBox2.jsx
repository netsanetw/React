import React from 'react'

const QuoteBox2 = (props) => {
    const {quote} = props;
  return (
    <div className='flex m-4'>
        <div className='flex flex-col items-center bg-blue-500 p-4 rounded-l-lg'>
            <div className='text-3xl mb-2'>
                {quote.author}
            </div>
            <div className='text-blue-300'>
                {quote.bio}
            </div>
          
        </div>
          <div className='p-12 rounded-r-full w-[420px] border border-stone-300 text-stone-500'>
                {quote.text}
        </div>
    </div>
  )
}

export default QuoteBox2;