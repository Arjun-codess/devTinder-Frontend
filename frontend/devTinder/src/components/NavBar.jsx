import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constant';
import { removeUser } from '../utils/userSlice';
const NavBar = () => {

  const user = useSelector(store => store.user)
  const dispatch = useDispatch()
  const navigate = useNavigate();
  // console.log(user);
  
  const handleLogOut = async() => {
    try {
      await axios.post(BASE_URL + "/logout",{},
        {
          withCredentials:true
        }
      );
      dispatch(removeUser());
      return navigate("/login");

    } catch (err) {
      console.log(err);   
    }
  }

  return (
    /*<div className="navbar bg-base-300 shadow-sm sticky top-0 ">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">👨‍💻devTinder</a>
  </div>
  {user && (<div className="flex gap-2">
    <input type="text" placeholder="Search" className="input w-24 md:w-auto " />
      <p>Welcome, {user.firstName}</p>
    <div className="dropdown dropdown-end mx-5 flex items-center">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full ">
          <img
            alt="user photo"
            src={user.photoUrl} />
        </div>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>)}
</div>*/

<div className="navbar bg-base-300 shadow-sm sticky top-0 z-50 px-3 md:px-6">

  <div className="flex-1 min-w-0">
    <Link to="/" className="btn btn-ghost text-lg md:text-xl whitespace-nowrap">
      👨‍💻devTinder
    </Link>
  </div>

  {user && (
    <div className="flex items-center gap-2 md:gap-4">

      <input
        type="text"
        placeholder="Search"
        className="input input-bordered input-sm w-24 sm:w-36 md:w-52"
      />

      <p className="text-sm md:text-base whitespace-nowrap">
        Welcome, <span className="font-semibold">{user.firstName}</span>
      </p>

      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle avatar"
        >
          <div className="w-9 md:w-10 rounded-full">
            <img
              alt="user photo"
              src={user.photoUrl}
            />
          </div>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-48 p-2 shadow-lg"
        >
          <li>
            <Link to="/profile">Profile</Link>
          </li>
          <li>
            <Link to="/connections">Connections</Link>
          </li>
          <li>
            <Link to="/requests">Requests</Link>
          </li>
          <li>
            <a onClick={handleLogOut}>Logout</a>
          </li>
        </ul>
      </div>

    </div>
  )}
</div>

  )
}

export default NavBar