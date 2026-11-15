import React, { useState } from 'react'
import axios from "axios";

const Login = () => {

  const [emailId,setEmailId] = useState("")
  const [password,setPassword] = useState("")

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:3000/login",{
        emailId,
        password,
      },{ withCredentials: true});
    } catch (error) {
      console.log(error);
      
    }
  }

  return (
  <div className="min-h-screen flex justify-center items-center px-4">

  <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-sm border p-4">

    <h1 className="text-3xl font-bold text-center mb-4">
      Login
    </h1>

    <label className="label">Email</label>
    <input type="email" value={emailId} className="input w-full" placeholder="Email"
    onChange={(e) => setEmailId(e.target.value)} />

    <label className="label my-2">Password</label>
    <input type="password" value={password} className="input w-full" placeholder="Password"
    onChange={(e) => setPassword(e.target.value)} />

    <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>

  </fieldset>
</div>
  )
}

export default Login

