import React, {useState} from 'react'

import clsx from "clsx";
const Switch = () => {
     const [isOn, setIsOn] = useState(false);
    //  const bgColor = isOn ? 'bg-yellow-200' : 'bg-stone-600'
  return (
   

    <div className={clsx("flex flex-col justify-center items-center h-screen",
        isOn ? "bg-yellow-100":"bg-slate-600"
    )}>
        <button
        onClick={()=> setIsOn(!isOn)}
        >
        <div className={clsx('w-12 h-12', isOn? 'bg-slate-300' :'bg-slate-200')}>

        </div>
        <div className={clsx('w-12 h-12', isOn? 'bg-slate-200' :'bg-slate-300')}>
      
        </div>
        </button>
    </div>
  )
}

export default Switch