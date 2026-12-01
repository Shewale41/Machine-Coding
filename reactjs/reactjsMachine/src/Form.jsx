import {useState} from 'react';

function Form() {

    const [name,setName] = useState("");
    const [age,setAge] = useState("");
    const [email,setEmail] = useState("");
    const [error,setError] = useState("");
    const [users,setUsers] = useState([]);
    
    function handleSubmit(e){
        e.preventDefault();

        if(!name.trim() || !email.trim() || !age.trim()){
            setError("Please Enter All Values");
            return;
        }

        if(name.trim().length < 2){
            setError("Name must be more than 2");
            return;
        }

        if(Number(age.trim()) < 18 ){
            setError("Age 18 less")
            return;
        }

        if(!email.trim().includes('@')){
            setError("Wrong Email")
            return;
        }

        setUsers((prev)=>[...prev,{id:Date.now(),name:name.trim(),age:Number(age.trim()),email:email.trim()}]);
        setAge("");
        setEmail("")
        setName("")
        setError("")
    }
  return (
    <>
     <form onSubmit={handleSubmit}>
        <input placeholder='name' value={name} onChange={(e)=>setName(e.target.value)}/>
        <input placeholder='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input placeholder='age' type='number' value={age} onChange={(e)=>setAge(e.target.value)}/>
        <button type='submit' >Submit</button>
     </form>
    {error && (<h1>{error}</h1>)
        
    }
     {
        users.length > 0 ? (
            users.map((user)=>(
                <div key={user.id}>
                    <h1>{user.name}</h1>
                    <p>{user.email}</p>
                    <p>{user.age}</p>
                </div>
            ))
        ):(<p>User Not Found</p>)
     }
    </>
  )
}

export default Form