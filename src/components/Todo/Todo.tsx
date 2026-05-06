import { useEffect, useState } from "react";


import TodoList from "./TodoList";
import TodoInput from "./TodoInput";
import type { Todo } from "../../types/todo";


const Todo = () => {
  
const[todos,setTodos]=useState<Todo[]>(()=>{
  const stored=localStorage.getItem("todos")
  return stored ?JSON.parse(stored):[]
})
useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos));
},[todos])


  return (
    <main className=" flex flex-col w-1/2 min-h-20 justify-center items-center m-auto gap-4">
      <h1 className=" text-4xl font-bold"> ToDo App</h1>
     <div className="w-full"><TodoInput setTodos={setTodos}/></div> 
     <div className="w-full"><TodoList todos={todos} setTodos={setTodos}/></div> 
    </main>
  )
}

export default Todo;
