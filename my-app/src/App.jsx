// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
import { Children } from 'react'
// import './App.css'
import Mycomponent from './assets/Mycomponent'
import  Mybutton  from './assets/Mybutton'

import Cat from './assets/Cat'
import Dog from './assets/Dog'
import Box1 from './assets/Box1'
import Box2 from './assets/Box2'
import Box3 from './assets/Box3'
import Box4 from './assets/Box4'
import QuoteBox1 from './assets/QuoteBox1'
import QuoteBox2 from './assets/QuoteBox2'
import QuoteBox3 from './assets/QuoteBox3'
import Header from './assets/Header'
import SearchBar from './assets/SearchBar'
import Footer from './assets/Footer'
import State from './assets/State'
import Widget1 from './assets/Widget1'
import Widget2 from './assets/Widget2'
import Widget3 from './assets/Widget3'
import Counter from './assets/Counter'

import Switch from './assets/Switch'
import ImageCoursel from './assets/ImageCoursel'
import { useState } from "react";
import CatCard from "./assets/CatCard";
import NavButton from "./assets/NavButton";
import CATS from "./assets/Cats";



// make sure the path is correct

// const quote1 = {
//   text: "One of my most productive days was throwing away 1000 lines of code.",
//   author: "Ken Thompson",
//   bio: "Designer of Unix Operating System",
// };

// const quote2 = {
//   text: "A ship in port is safe, but that's not what ships are built for.",
//   author: "Admiral Grace Hopper",
//   bio: "Inventor of Programming Compilers",
// };

// const quote3 = {
//   text: "If you optimize everything, you will always be unhappy.",
//   author: "Donald Knuth",
//   bio: "Pioneer of Algorithm Analysis",
// };

// const quotes = [quote1, quote2, quote3];


// const Message = (props) =>{
//   const{text, bgcolor} = props

//   return(
//     <div style = {{background:bgcolor}}>
//     {text}
    
//     </div>
//   )
// }
// const Box = (props) =>{
//   const{label, textColor, bgColor,large} = props
//   return(
//     <div style ={{background:bgColor,color:textColor,fontSize: large ? '40px':'12px'}}>
//       {label}
//     </div>
//   )
// }

function App() {
        
     const [catIdx, setCatIdx] = useState(0)

  console.log('laoding....')

  //B const boolean = false;
  
  

  return (

    
    <>
    {/* <Box label = 'first one' bgColor = 'red' textColor = 'black' large = {true}/>
    <Box label = 'second one' bgColor = 'blue' textColor = 'white'/>
    <Box label = 'third one' bgColor = 'purple' textColor = 'black'/> */}
      

 {/* <div><Message text = 'hi' bgcolor='red'/>
      <Message text = 'hiiiiii' bgcolor='lavender'/></div>

      <h1>26th min</h1> */}
      {/* <Mycomponent bgcolor="lavender" height={80}>
        hello
        </Mycomponent>
         <Mycomponent bgcolor="red" height={80}>
        bye    

        
        </Mycomponent>
       */}
       {/* <div className='text-rose-300 bg-red-700'>one</div>
       <div className='text-slate-500 border-4 border-slate-400'>Two</div>
       <div className='text-xl text-purple-500'>
        <div className='border-4 border-sky-500'>four</div>
        <div className='bg-violet-200 border-l-8 border-purple-800800'>five</div>
       </div> */}

       {/* <button className='text-green-300 border-2 border-green-400 m-2 py-2 px-8 rounded-md'>first</button>
       <button className='bg-blue-300 text-white text-xl py-2 px-8 rounded-lg hover:text-base m-4'>second</button>
       <button className='bg-violet-100 text-violet-500 rounded-full m-2 py-2 px-8'>third</button>
       <button className='m-4 bg-cyan-700 text-cyan-100 rounded-lg p-10 hover:text-cyan-700 hover:bg-cyan-100'>fourth</button> */}
       
       {/*B <div className={`${boolean ? "bg-red-500":"bg-purple-500"} text-white`}>
        classname
       </div> */}
      {/* <Mybutton >
        clickMe
      </Mybutton>
      <Mybutton large>
       Submit
      </Mybutton> */}

      {/* <div className='flex h-64 p-4 m-4 border-2 border-green-400 justify-center' >
        <Cat/>
        <Cat/>
        <Cat/>
      </div>
      <div className='flex h-64 p-4 m-4 border-2 border-red-400 justify-between'>
        <Cat/>
        <Cat/>
        <Cat/>
    </div >
        <div className='flex h-64 p-4 m-4 border-2 border-blue-400 justify-center items-center'>
        <Cat/>
        <Cat/>
        <Cat/>
     </div>
        <div className='flex h-64 p-4 m-4 border-2 border-purple-400 justify-around items-end'>
        <Cat/>
        <Cat/>
        <Cat/>
      </div>
     <div className='flex h-82 p-4 m-4 border-2 border-orange-400 justify-between items-center'>
        <Cat/>
        <Cat/>
        <Cat/>
        
      </div> 
      */}
      {/* <Box4/>
      <Box1/>
      <Box2/>
      <Box3/> */}
    {/* <div className="flex flex-col items-center mt-10 space-y-8">
  <QuoteBox1 quote={quote1} />
  <QuoteBox2 quote={quote2} />
  <QuoteBox3 quote={quote3} />
</div> */}

{/* <Header/>
   <div className="flex min-h-screen">
      <SearchBar /> {/* now Search can use flex-1 */} 
    {/* </div>
    <Footer/> */} 
        {/* <State/> */}


    {/* <Widget1/>
      <Widget2/>
      <Widget3/> */}

      
  {/* <Switch/> */}
  {/* <ImageCoursel/> */}
   <div className="flex justify-center">
      <NavButton 
        icon="fa-square-caret-left"
        show={catIdx > 0}
        onClick={() => setCatIdx(catIdx - 1)}
      />
      <CatCard cat={CATS[catIdx]}/>
      <NavButton 
        icon="fa-square-caret-right"
        show={catIdx < CATS.length - 1}
        onClick={() => setCatIdx(catIdx + 1)}
      />
    </div>
      
      

                    
       <h2>3:59</h2>
    </>
  )
}

export default App;