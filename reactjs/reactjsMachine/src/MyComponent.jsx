import {useState} from 'react';

const initialTasks = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Practice Node.js", completed: true },
  { id: 3, title: "Prepare for interview", completed: false }
];

export function MyComponent(){
   
 const [tasks,setTasks] = useState(initialTasks);
 const [title,setTitle] = useState("");
 const [search,setSearch] = useState("")
 const [sresult,setSresult] = useState([]);

function addTask(){
    const newTask = title.trim();
    if(!newTask) return;

    const newEntry = {
        id: Date.now(),
        title:newTask,
        completed : false
    }

    setTasks((prevTasks) => [...prevTasks, newEntry]);
    setTitle("");
    
}

 function deleteTask(id){
    const newTasks = tasks.filter((task)=>task.id!== id)
    setTasks(newTasks);
 }

 function toggleCompletion(id){
    const newTasks = tasks.map((task)=>{
        if(task.id===id){
            return {...task,completed:!task.completed}
        }
        return task;
    })
    setTasks(newTasks);
 }

 function searchTasks(){
    const lowerCaseSearch = search.toLowerCase();
    const tempTask = tasks.filter((task)=>{
        return task.title.toLowerCase().includes(lowerCaseSearch);
    })
    setSresult(tempTask)
 }

    return (
        <>
            <div>
                <h1>Rendering all tasks</h1>
                {tasks.map((task)=>{
                 return   (<div key={task.id}>
                 <h3 >{task.title} status {task.completed ? "done" : "pending"} </h3>
                 <button onClick={()=>(deleteTask(task.id))}>Delete</button>
                 <button onClick={()=>(toggleCompletion(task.id))}>Toggle Completion</button>
                </div>   )
                })}
            </div>

            <div>
                <h1>Adding a new Task</h1>
                <input placeholder='Task Title' value={title} onChange={(e)=>setTitle(e.target.value)} />
                <button onClick={addTask}>+Add Task</button>
            </div>

            <div>
                <h1>Search a task</h1>
                <input placeholder='search for you task' value={search} onChange={(e)=>setSearch(e.target.value)}  ></input>
                <button onClick={()=>searchTasks(search)}>Search</button>
                 {sresult &&  sresult.map((task)=>{
                 return   (<div key={task.id}>
                 <h3 >{task.title} status {task.completed ? "done" : "pending"} </h3>
                </div>   )
                })}
            </div>
        </>
    )
}