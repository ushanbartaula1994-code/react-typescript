import { useState } from 'react';
import  type {Todo} from '../../types/todo'

 type Props={
  todo:Todo,
  onDelete:(id:number)=>void
  onToggle:(id:number)=>void
  onEdit:(id:number,newTask:string)=>void

}


const TodoItem = ({todo,onDelete,onToggle,onEdit}:Props) => {
const[isEditing,setIsEditing]=useState(false);
const[editText,setEditText]=useState(todo.task);
const handleSave=()=>{
  onEdit(todo.id,editText)
  setIsEditing(false)
}

  return (
    <div className="w-full">
      {!isEditing && (
        <div className="flex w-full justify-between p-3">
      <span  className={`cursor-pointer w-1/2 bg-amber-600 text-white rounded-full p-3  ${todo.completed ?"line-through text-gray-400":"" }`}
       onClick={()=>onToggle(todo.id)}>

      {todo.task}</span>
      <button className="px-3 rounded-full bg-cyan-700 active:bg-gray-500 text-white" onClick={()=>{setIsEditing(true)}}>edit</button>
      <button className="px-3  bg-red-700 rounded-full active:bg-gray-500 text-white" onClick={()=>{onDelete(todo.id)}}>delete</button>
      </div>
      )}

      {isEditing&&(
        <div className="flex">
          <input onChange={(e)=>setEditText(e.target.value)}
           type="text" value={editText} />
           <button onClick={handleSave}>save</button>
          
        </div>
      )}
        </div>
    
  )
}

export default TodoItem;
