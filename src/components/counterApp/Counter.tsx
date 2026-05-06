import { useState } from "react";


const Counter  = () => {
    const [value,setValue]=useState<number>(0)

    const handleIncrement=()=>{
        setValue(value+1)
       
        }
         const handleDecrement=()=>{
         
                setValue((prev) => (prev > 0 ? prev - 1 : 0));
            }

    
  return (
    <>
    <main className="border-2 w-1/3 h-48  flex flex-col items-center justify-center m-auto gap-4 rounded-xl p-5">
        <p className="text-7xl font-bold text-gray-500">{value}</p>
       <div><button className=" px-2 py-1 rounded text-white bg-black active:bg-gray-700 " onClick={handleIncrement}>increment</button>
        <button disabled={value===0} className=" px-2 py-1 rounded text-white bg-black ml-2 active:bg-gray-700 " onClick={handleDecrement}>decrement</button></div> 
    </main>
      
    </>
  )
}

export default Counter
