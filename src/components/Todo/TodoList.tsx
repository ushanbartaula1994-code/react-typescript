import TodoItem from  '../Todo/TodoItem'
import type {Todo} from '../../types/todo' 
import type React from "react"; 


    type Props={
      todos:Todo[]
       setTodos:React.Dispatch<React.SetStateAction<Todo[]>>
    }

const TodoList = ({todos,setTodos}:Props) => {

  const deleteTodo=(id:number)=>{
    setTodos((prev)=>prev.filter((todo)=>todo.id !==id))

  }
  const toggleTodo=(id:number)=>{
    setTodos((prev)=>prev.map((todo)=>todo.id === id ?{...todo,completed : !todo.completed}:todo) )
  }
  const startEdit=(id:number,newTask:string)=>{
    setTodos((prev)=>prev.map((todo)=>todo.id===id ? {...todo,task:newTask}:todo))
  }
  return (
    <main className= " border-amber-200 w-full">
     {todos.map((todo)=>(
      <TodoItem 
      key={todo.id}
      todo={todo}
      onDelete={deleteTodo}
      onToggle={toggleTodo}
      onEdit={startEdit}
      />
     ))}
    </main>
  )
}

export default TodoList
