import { useState,useEffect } from "react";

const Todo = () => {
  const [text, setText] = useState<string>("");
const [todos, setTodos] = useState<string[]>([])
  const[editingtext,setEditingText]=useState<string>('')
  const[editingid,setEditingId]=useState<number|null>(null)

  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  const addTodo = () => {
    if (!text.trim()) return;
   
    

    setTodos((prev) => [...prev, text]);
    setText("")};

  const deleteTodo = (index: number) => {
    setTodos((prev) =>
      prev.filter((_, i) => i !== index)
    )};
    const startEdit=(index:number,value:string)=>{
        setEditingId(index);
        setEditingText(value);   
    }
    const saveEdit = () => {
        if (editingid===null)
            return;
  setTodos((prev) =>
    prev.map((todo, i) =>
      i === editingid ? editingtext : todo
    )
  );

  setEditingId(null);
  setEditingText("");
};
  return (
    <div className="flex flex-col m-auto items-center gap-10 w-1/2 min-h-20 p-5 bg-black text-white">
      
      
      <div className="w-full flex justify-between gap-2">
        <input
          className="border-2 border-amber-600 rounded w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="enter todo..."
        />

        <button
          className="rounded bg-amber-600 text-white px-2 py-3"
          onClick={addTodo}
        >
          Add Todo
        </button>
      </div>

      <ul className="w-full flex flex-col gap-2">
        {todos.map((todo, i) => (
          <li
            key={i}
            className="flex justify-between items-center  p-2 rounded"
          >
            {editingid===i?(
                <div className=" border-2 p-2
                ">
                <input className=" w-96 outline-none " value={editingtext}
                onChange={(e)=>(setEditingText(e.target.value))} />
                <button className="bg-cyan-800 text-white px-2  py-1 rounded ml-10" onClick={saveEdit}>save</button>
                </div>
            ) :
            <>
            <span className=" w-full">{todo}</span>
            <button className="rounded bg-cyan-600  px-3 text-white" onClick={()=>startEdit(i,todo)}>edit</button>
            </> 
            }

            <button
              className="bg-red-500 rounded text-white px-2 ml-1"
              onClick={() => deleteTodo(i)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
};

export default Todo;