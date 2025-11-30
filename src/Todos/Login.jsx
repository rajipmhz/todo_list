import { useState } from "react";

import { users } from "../Storage/Data";

function Login({setUser}){
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const handleLogin=()=>{
    if(!email||!password){
        return alert("Enter your email &password");
    }
    
    const found=users.find((u)=>u.email===email&&u.password===password);
    if(!found){
        return alert("Invalid email or password");
    }
    localStorage.setItem("loggedInUser",email);
    setUser(email);
}

return (
  <div className="min-h-screen flex justify-center items-center bg-gray-100">
    <div className="bg-white p-8 rounded-xl shadow-lg w-80">

      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Login
      </h2>

      <label className="block mb-4">
        <span className="text-gray-700 font-medium">Email</span>
        <input
          type="text"
          value={email}
          placeholder="Enter your Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        />
      </label>

      
        <label className="block mb-4">
        <span className="text-gray-700 font-medium">Password</span>
        <input
          type="password"
          value={password}
          placeholder="Enter your Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        />
      </label>

      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
      >
        Login
      </button>

    </div>
  </div>
);

}

export default Login;