import React from 'react'

const SearchBar = () => {
  return (
    <div className="flex-col flex justify-center items-center bg-orange-100 min-h-screen w-full">
        <div className='text-orange-400 text-6xl mb-4'>
            Foogle
        </div>
        <div className='flex items-center border-orange-300 border bg-orange-200 rounded-full   w-64 sm:w-80 md:w-[30rem] lg:w-[40rem] h-14 p-4 mb-2'>
            <i className="fa-solid fa-magnifying-glass text-orange-500 ml-1 text-xl "></i>
  <input 
    type="text" 
    placeholder="Search Foogle..." 
    className="flex-1 bg-orange-200 outline-none px-3 rounded-full"
  />        </div>
        <div className='mt-4'>
            <button className='m-1 rounded-md bg-violet-200 px-4 py-2 text-violet-400'>
              Foogle Search
            </button>
            <button className='m-1 rounded-md bg-violet-200 px-4 py-2 text-violet-400'>
               Image Search
            </button>
        </div>
    </div>
  )
}

export default SearchBar