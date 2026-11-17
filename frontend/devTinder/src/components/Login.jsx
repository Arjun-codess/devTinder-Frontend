import React, { useState } from 'react'
import axios from "axios";
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constant';

const Login = () => {

  const [emailId,setEmailId] = useState("rahul@gmail.com")
  const [password,setPassword] = useState("Rahul@123")
  const [error, setError] = useState("")
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(BASE_URL + "/login",{
        emailId,
        password,
      },{ withCredentials: true})
      console.log(res.data);
      dispatch(addUser(res.data));
      navigate("/")
    } catch (error) {
      setError(error?.response?.data || "Something went wrong with L" );
      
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
    <p className="text-red-500">{error}</p>
    <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>

  </fieldset>
</div>
  )
}

export default Login

