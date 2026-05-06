import type React from "react";
import type { Todo } from "../../types/todo";
import { useState } from "react";



 type Props={
    setTodos:React.Dispatch<React.SetStateAction<Todo[]>>
 }


const TodoInput = ({setTodos}:Props) => {
    
const [text ,setText]=useState('')
const handleAdd=()=>{
    if(!text.trim()) return;
    const newTodo:Todo={
        id:Date.now(),
        task:text,
        completed:false,
    }
    setTodos((prev)=>[...prev,newTodo])
    setText('')
}

  return (
    <main className="">
        <div className=" flex">
            <input  className="w-full border-2 border-amber-400 rounded-xl"
            onChange={(e)=>setText(e.target.value)}
             type="text" value={text}  />
            <button className="bg-amber-600 text-white rounded ml-2"
            onClick={handleAdd}
            >Add Todo</button>
        </div>
      
    </main>
  )
}

export default TodoInput
