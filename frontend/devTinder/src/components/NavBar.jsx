import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";
import { removeUser } from "../utils/userSlice";
import { addSearch, clearSearch } from "../utils/searchSlice";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const searchResults = useSelector((store) => store.search);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleLogOut = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });

      dispatch(removeUser());
      dispatch(clearSearch());
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const searchThem = async (name) => {
    try {
      const res = await axios.post(
        BASE_URL + "/profile/search",
        { name },
        { withCredentials: true },
      );

      dispatch(addSearch(res.data.data || []));
      setShowResults(true);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!search.trim()) {
      dispatch(clearSearch());
      setShowResults(false);
      return;
    }

    const timer = setTimeout(() => {
      searchThem(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    setShowResults(false);
    navigate(`/search?name=${encodeURIComponent(search.trim())}`);
  };

  const openProfile = (userId) => {
    setShowResults(false);
    setSearch("");
    dispatch(clearSearch());
    navigate(`/profile/${userId}`);
  };

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-3 md:px-6 min-h-20">
      <div className="flex-1 min-w-0">
        <Link to="/" className="flex items-center">
          <img
            src="/devtinder-logo.png"
            alt="DevTinder Logo"
            className="h-16 md:h-20 w-auto object-contain"
          />
        </Link>
      </div>

      {user && (
        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative">
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search developers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => {
                  if (search.trim()) setShowResults(true);
                }}
                className="input input-bordered input-sm w-32 sm:w-44 md:w-60"
              />
            </form>

            {showResults && search.trim() && (
              <div className="absolute top-11 right-0 w-72 bg-base-100 shadow-xl rounded-box z-100 max-h-80 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => openProfile(item._id)}
                      className="flex items-center gap-3 p-3 hover:bg-base-200 cursor-pointer"
                    >
                      <div className="avatar">
                        <div className="w-11 rounded-full">
                          <img src={item.photoUrl} alt="developer" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold truncate">
                          {item.firstName} {item.lastName}
                        </p>

                        <p className="text-xs opacity-60">
                          {item.role || "Developer"}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="p-4 text-sm text-center">No developers found</p>
                )}
              </div>
            )}
          </div>

          <p className="text-sm md:text-base whitespace-nowrap hidden sm:block">
            Welcome, <span className="font-semibold">{user.firstName}</span>
          </p>

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-9 md:w-10 rounded-full">
                <img alt="user photo" src={user.photoUrl} />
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
  );
};

export default NavBar;
