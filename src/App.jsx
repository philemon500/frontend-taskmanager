
import './App.css'
import axios from "axios";

import { useEffect, useState } from "react";

 
function App() {
const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
});

const [tasks, setTasks] = useState([]);
const [editId, setEditId] = useState(null);

const  submit = async(e)=>{
  e.preventDefault();
  if(editId===null){
    const res = await axios.post("http://localhost:3000/tasks", form);
    setTasks(res.data.data);
  }
  else{
    const res = await axios.put(`http://localhost:3000/tasks/${editId}`, form);
    setTasks(tasks.map(task =>
      task.id === res.data.data.id ? res.data.data : task
    ));
    setEditId(null)
  }      
  setForm({title: "", description: "", status: "pending",});

}
const editTask = async(task)=>{
  setEditId(task.id)
  setForm({title: task.title, description: task.description, status: task.status,});
}

const handleChange =(e)=>{
  setForm({...form, [e.target.name]: e.target.value})

}
useEffect(()=>{
  const fetchAlltasks = async()=>{
  try{
    const res = await axios.get("http://localhost:3000/tasks", form);
    setTasks(res.data.data);
  }
  catch (error) {
      console.error("Error loading tasks", error);
  }
}
  fetchAlltasks();
},[]);
  return (
    <>
    <div className='bg-gray-200 p-4'>
      <form onSubmit={submit}>
        <h1 className='text-3xl font-bold text-blue-600 p-4'>Task Manager</h1>
        <div className=" flex flex-wrap justify-center" >
          <input name="title" className="rounded-lg p-2  border-none shadow-lg  mr-4 " type='text' value={form.title} onChange={handleChange} placeholder='Title' ></input>
          <input name="description" className="rounded-lg p-2  border-none shadow-lg  mr-4 " type='text' value={form.description} 
          onChange={handleChange} placeholder='Desciption' ></input>
          {editId && (<select name='status' value={form.status} onChange={handleChange} 
            className="rounded-lg p-2 border-none shadow-lg mr-4">
            <option value="Pending">Pending</option>
            <option value="Progress">In progress</option>
            <option value="Done">Completed</option>
          </select>)}
          <button className="bg-indigo-500 text-white shadow-lg shadow-indigo-500/50 rounded-lg p-2 px-6">
          {editId ? "Update Task" : "Add Task"}
          </button>
        </div>
      </form>
      
    </div>
    <div className='flex flex-col items-center'>
      {tasks.length> 0 ? tasks.map((task) => (
      <div key={task.id}className="flex w-full max-w-3xl mt-6  ">
        <div className="bg-gray-100 p-4 rounded shadow  w-full flex flex-wrap justify-between">
          <h3 className="text-lg font-semibold mr-4 mt-1">{task.title}</h3>
          <p className="text-sm text-gray-600 mt-2 mr-2">{task.description}</p>
          <p className="text-sm text-gray-600 mt-2 mr-2">
            Status: <span className="font-medium">{task.status}</span>
          </p>
          <button
            className="bg-sky-500/100 text-white shadow-lg shadow-sky-500/50 rounded-lg p-2 px-6"
            onClick={()=> editTask(task)}
          >
            Edit
          </button>
        </div>
      </div>
      )) : 
      <p className="text-sm text-lg font-semibold text-gray-600 mt-2 mr-2">
        No tasks
      </p>
      }
      </div>
       
    </>
  )
}

export default App
