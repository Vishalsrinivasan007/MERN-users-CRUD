import { useState,useEffect } from "react";

function App(){
  let [users,setusers]=useState([])
  let [loading,setloading]=useState(true)
  let [name,setName]=useState("")
  let [email,setEmail]=useState("")
  let [editid,seteditId]=useState(null)
  useEffect(()=>{
    fetchUser()
  },[])

  function fetchUser(){
    fetch('http://localhost:5000/api/users')
    .then(res=>res.json())
    .then((data)=>{
      setusers(data)
      setloading(false)
    })
    .catch((err)=>{
      console.log('cannot fetch user',err);
      setloading(false)
    })
  }

  function handleaddUser(e){
      e.preventDefault()

      fetch('http://localhost:5000/api/users',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name,email})
      })
      .then(res=>res.json())
      .then((data)=>{
        setusers(prev=>[...prev,data])
        setName('')
        setEmail('')
      })
      .catch((err)=>{
        console.log('cannot add user',err);
      })
  }

  function deleteUser(id){
    fetch(`http://localhost:5000/api/users/${id}`,{
        method:'DELETE'
      })
      .then(res=>res.json())
      .then((data)=>{
        console.log('deleted user',data);
        setusers(prev=>prev.filter(u=>u._id!==id))
      })
      .catch((err)=>{
        console.log('error in deleting user',err);
      })
  }
  function updateUser(e){
    e.preventDefault()
    fetch(`http://localhost:5000/api/users/${editid}`,{
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name,email})
    })
    .then(res=>res.json())
    .then((data)=>{
      setusers(prev=>prev.map(u=>u._id===editid ? data : u))
      seteditId(null)
      setName('')
      setEmail('')
    })
    .catch((err)=>{
      console.log('error in updating user',err);
    })
  }

  function startedit(user){
      seteditId(user._id)
      setName(user.name)
      setEmail(user.email)
  }
  if(loading){
    return <h2>users loading...</h2>
  }
  return(
    <div>
      <h1>users list...</h1>
      <form action="" onSubmit={editid ? updateUser : handleaddUser}>
        <input type="text"
        value={name}
        placeholder="Enter the name"
        onChange={(e)=>{setName(e.target.value)}} 
        required/>
        
        <input type="email"
        value={email}
        placeholder="Enter the email"
        onChange={(e)=>{setEmail(e.target.value)}} 
        required/>
        <button type="submit">{editid ? 'update user':'Add user'}</button>
      </form>
      {users.map(user=>(
        <div key={user._id}>
          <strong>{user.name}</strong>
          <p>{user.email}</p>
          <button onClick={()=>{deleteUser(user._id)}}>delete user</button>
          <button onClick={()=>{startedit(user)}}>Edit user</button>
        </div>
      ))}
    </div>
  )
}
export default App