import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../utils/requestSlice";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async (status, requestId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(requestId))
    } catch (err) {
      console.log(err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests", {
        withCredentials: true,
      });

      dispatch(addRequests(res?.data?.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return;
  if (requests.length === 0) return <h1 className="flex justify-center">No Request Found</h1>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Requests</h1>

        <p className="text-base-content/60 mt-2">Your developer network</p>

        <p className="text-sm text-primary font-semibold mt-2">
          {requests.length} Requests
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {requests.map((request) => {
          const user = request.fromUserId;

          return (
            <div
              key={user._id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-base-200 border border-base-300 rounded-2xl shadow-sm hover:shadow-md transition-all"
            >
              <div className="avatar">
                <div className="w-16 h-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img
                    src={
                      user.photoUrl || "https://placehold.co/200x200?text=User"
                    }
                    alt="photo"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold">
                  {user.firstName} {user.lastName}
                </h2>

                <p className="text-sm text-base-content/60 mt-1">
                  {user.age && `${user.age} years`}
                  {user.age && user.gender && " • "}
                  {user.gender}
                </p>

                <p className="text-sm text-base-content/70 mt-2 line-clamp-2">
                  {user.about || "No bio available"}
                </p>
              </div>

              <div className="flex gap-2 sm:flex-col lg:flex-row">
                <button
                  onClick={() => reviewRequest("accepted", request._id)}
                  className="btn btn-primary btn-sm"
                >
                  Accept
                </button>

                <button
                  onClick={() => reviewRequest("rejected", request._id)}
                  className="btn btn-outline btn-error btn-sm"
                >
                  Reject
                </button>
              </div>
            </div>
          );
        })}

        {requests.length === 0 && (
          <div className="text-center py-16 bg-base-200 rounded-2xl">
            <h2 className="text-xl font-bold">No Requests Yet</h2>
            <p className="text-base-content/60 mt-2">
              When someone sends you a connection request, it will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Requests;
