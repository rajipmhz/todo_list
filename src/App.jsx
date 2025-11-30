import { useState,useEffect } from "react";
import Login from "./Todos/Login";
import Todo from "./Todos/Todo";
import { users as initialUsers } from "./Storage/Data";
function App(){
  const [user,setUser]=useState(null);

  useEffect(()=>{
    const saveUsers=JSON.parse(localStorage.getItem("users"));

    if(!saveUsers){
      localStorage.setItem("users",JSON.stringify(initialUsers));
    }
  },[])

  useEffect(()=>{
    const logged= localStorage.getItem("loggedInUser");
    if(logged){
      setUser(logged);
    }
  },[]);
  return (
    <div>
      {user?(<Todo user={user} setUser={setUser}/>):(<Login setUser={setUser}/>)}
    </div>
  );
}

export default App;