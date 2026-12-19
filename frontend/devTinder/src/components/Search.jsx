
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constant";

const Search = () => {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const name = searchParams.get("name") || "";

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    const searchDevelopers = async () => {

      if (!name.trim()) {
        setUsers([]);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const res = await axios.post(
          BASE_URL + "/profile/search",
          { name },
          { withCredentials: true }
        );

        setUsers(res.data.data || []);

      } catch (err) {
        console.log(err);
        setError("Unable to search developers. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    searchDevelopers();

  }, [name]);

  if (loading) {
    return (
      <div className="flex justify-center mt-16">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (

    <div className="max-w-5xl mx-auto p-5 mt-8">

      <h1 className="text-2xl font-bold mb-6">
        Search Results for "{name}"
      </h1>

      {error && (
        <p className="text-error text-center">{error}</p>
      )}

      {!error && users.length === 0 && (
        <p className="text-center mt-10 opacity-60">
          No developers found.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {users.map((user) => (

          <div
            key={user._id}
            onClick={() => navigate(`/profile/${user._id}`)}
            className="card bg-base-300 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
          >

            <figure>
              <img
                src={user.photoUrl}
                alt="Developer"
                className="w-full h-52 object-cover"
              />
            </figure>

            <div className="card-body">

              <h2 className="card-title">
                {user.firstName} {user.lastName}
              </h2>

              <p className="text-sm opacity-70">
                {user.role || "Developer"}
              </p>

              <div className="flex flex-wrap gap-2 mt-2">

                {user.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="badge badge-primary"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              <button className="btn btn-outline btn-sm mt-3">
                View Profile
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Search;
