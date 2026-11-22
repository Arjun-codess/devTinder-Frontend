import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constant'
import { addConnections } from '../utils/connectionSlice'
import {useDispatch, useSelector} from "react-redux"

const Connections = () => {
    const dispatch = useDispatch();
    const connections = useSelector(store => store.connections)
    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/connections",{withCredentials: true,})

            console.log(res?.data?.data);
            dispatch(addConnections(res?.data?.data))
            
        } catch (err) {
            console.log(err);
            
        }
    }

    useEffect(() => {
        fetchConnections();
    },[]);


    if(!connections) return;
    if(connections.length ===  0) return <h1>No connections found</h1>


  return (
    <div className="max-w-4xl mx-auto px-4 py-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Connections</h1>
        <p className="text-base-content/60 mt-2">
          Your developer network
        </p>
        <p className="text-sm text-primary font-semibold mt-2">
          {connections.length} Connections
        </p>
      </div>

      <div className="flex flex-col gap-4">

        {connections.map((connection) => (
          <div
            key={connection._id}
            className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-base-200 border border-base-300 rounded-2xl shadow-sm hover:shadow-md transition-all"
          >

            <div className="avatar">
              <div className="w-16 h-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  src={connection.photoUrl || "https://placehold.co/200x200?text=User"}
                //   alt={connection.firstName}
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold">
                {connection.firstName} {connection.lastName}
              </h2>

              <p className="text-sm text-base-content/60 mt-1">
                {connection.age && `${connection.age} years`}
                {connection.age && connection.gender && " • "}
                {connection.gender}
              </p>

              <p className="text-sm text-base-content/70 mt-2 line-clamp-2">
                {connection.about || "No bio available"}
              </p>
            </div>

            {/* <div className="flex gap-2 sm:flex-col lg:flex-row">
              <button className="btn btn-primary btn-sm">
                Accept
              </button>

              <button className="btn btn-outline btn-error btn-sm">
                Reject
              </button>
            </div> */}

          </div>
        ))}

      </div>
    </div>
  )
}

export default Connections