import { useState } from "react";


const Form = () => {
    const [name,setName]=useState<string>('')
    const [email,setEmail]=useState<string>('')
    const [password,setPassword]=useState<string>('')
    const [errormassage,setError]=useState<string>('')
    

    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if(!email.includes('@')){
            return setError("email must include @")
        }

        if(password.length<6){
            return setError("password must be more then 6 char")
        }
        else{
            alert("form submited")}
        setError('')
        setName('')
        setPassword('')
        setEmail('')
    }


  return (
    <main className="h-screen flex justify-center">
        <form className="flex flex-col  rounded-2xl gap-6 border-2 w-1/3 h-full items-center bg-black text-white " onSubmit={handleSubmit}> 
            <h2 className="text-2xl font-bold">Form</h2>
            <div className=" flex flex-col gap-3 w-1/3">
            <label htmlFor="name">Full Name:</label>
            <input required className="outline-2 rounded active:outline-amber-400"
            onChange={(e)=>(setName(e.target.value))}
           id="name" type="text" placeholder="enter full name" value={name}/>
            
          <label htmlFor="email">Email: </label> 
            <  input required className="outline-2 rounded active:outline-amber-400"
            onChange={(e)=>(setEmail(e.target.value))}
           id="email"  type="email" placeholder="include @" value={email} />
             
            <label htmlFor="Password">Password:</label>
                <input required className="outline-2 rounded active:outline-amber-400"
                onChange={(e)=>(setPassword(e.target.value))}
                 type="password" placeholder="min 6 character" value={password}/>
            </div>

          <div className="flex w-1/3 justify-center "> <button className="bg-white px-2 py-1 text-black rounded active:bg-gray-700 cursor-pointer">Submit</button></div> 
        </form>

      
    </main>
  )
}

export default Form
