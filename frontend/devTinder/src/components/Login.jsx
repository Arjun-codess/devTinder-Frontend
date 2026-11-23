import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

const Login = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setLoginForm] = useState(true);
  const [emailId, setEmailId] = useState("elon@gmail.com");
  const [password, setPassword] = useState("Elon@123");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      console.log(res.data);
      dispatch(addUser(res.data));
      navigate("/");
    } catch (error) {
      setError(error?.response?.data || "Something went wrong with L");
    }
  };

  const handleSignUp = async () => {
  try {
    const res = await axios.post(
      BASE_URL + "/signup",
      {
        firstName,
        lastName,
        emailId,
        password,
      },
      { withCredentials: true }
    );

    console.log(res.data);
    dispatch(addUser(res.data.data));
    navigate("/profile");
  } catch (error) {
    setError(error?.response?.data || "Something went wrong with Signup");
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center px-4">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-sm border p-4">
        <h1 className="text-3xl font-bold text-center mb-4">
          {isLoginForm ? "Login" : "Sign Up"}
        </h1>

        {!isLoginForm && (
          <>
            <label className="label">First Name</label>
            <input
              type="text"
              value={firstName}
              className="input w-full"
              placeholder="First Name"
              onChange={(e) => setFirstName(e.target.value)}
            />

            <label className="label">Last Name</label>
            <input
              type="text"
              value={lastName}
              className="input w-full"
              placeholder="Last Name"
              onChange={(e) => setLastName(e.target.value)}
            />
          </>
        )}

        <label className="label">Email</label>
        <input
          type="email"
          value={emailId}
          className="input w-full"
          placeholder="Email"
          onChange={(e) => setEmailId(e.target.value)}
        />

        <label className="label my-2">Password</label>
        <input
          type="password"
          value={password}
          className="input w-full"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className="text-red-500">{error}</p>
        <button className="btn btn-neutral mt-4" onClick={isLoginForm? handleLogin : handleSignUp }>
          {isLoginForm ? "Login" : "Sign Up"}
        </button>
        <p
          onClick={() => setLoginForm((value) => !value)}
          className="mt-5 text-center text-sm text-gray-600 cursor-pointer"
        >
          {isLoginForm ? (
            <>
              New to DevTinder?
              <span className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all duration-200">
                Create an account
              </span>
            </>
          ) : (
            <>
              Already have an account?
              <span className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all duration-200">
                Login here
              </span>
            </>
          )}
        </p>
      </fieldset>
    </div>
  );
};

export default Login;
