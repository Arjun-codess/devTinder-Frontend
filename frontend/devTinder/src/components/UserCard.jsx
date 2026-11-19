import React from 'react'

const UserCard = ({user}) => {
  const {firstName,lastName,photoUrl,age,gender,about} = user
  return (
    <div className="card bg-base-300 w-96 shadow-sm">
    <figure>
    <img
      src={user.photoUrl}
      alt="photo" />
    </figure>
    <div className="card-body">
    <h2 className="card-title">{firstName + "" + lastName}</h2>
    {age && gender && <p>{age + " " + gender}</p>}
    <p>{about}</p>
    <div className="card-actions justify-center my-4">
      <button className="btn btn-primary">Ignored</button>
      <button className="btn btn-secondary">Interested</button>
        </div>
        </div>
    </div>
  )
}

export default UserCard


// import { useState } from "react";
// import axios from "axios";
// import { BASE_URL } from "../utils/constant";
// import { useDispatch } from "react-redux";
// import { removeUserFromFeed } from "../utils/feedSlice";

// const UserCard = ({ user }) => {
//   const {
//     _id,
//     firstName,
//     lastName,
//     age,
//     gender,
//     about,
//     photoUrl,
//     skills = [],
//   } = user;

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const dispatch = useDispatch();

//   const handleRequest = async (status) => {
//     try {
//       setLoading(true);
//       setMessage("");

//       await axios.post(
//         `${BASE_URL}/request/send/${status}/${_id}`,
//         {},
//         { withCredentials: true }
//       );

//       // Remove user from feed after successful request
//       dispatch(removeUserFromFeed(_id));

//     } catch (error) {
//       setMessage(
//         error.response?.data?.message || "Something went wrong"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="card bg-base-100 w-full max-w-sm shadow-xl border border-base-300 overflow-hidden">

//       {/* Profile Image */}
//       <figure className="h-72 bg-base-200">
//         <img
//           src={photoUrl || "https://placehold.co/400x400?text=No+Photo"}
//           alt={`${firstName} ${lastName}`}
//           className="w-full h-full object-cover"
//         />
//       </figure>

//       {/* Card Body */}
//       <div className="card-body">

//         {/* Name */}
//         <h2 className="card-title text-2xl">
//           {firstName} {lastName}
//         </h2>

//         {/* Age and Gender */}
//         {(age || gender) && (
//           <p className="text-sm text-base-content/70">
//             {age && `${age} years`}
//             {age && gender && " • "}
//             {gender}
//           </p>
//         )}

//         {/* About */}
//         <p className="text-sm leading-relaxed">
//           {about || "No introduction available."}
//         </p>

//         {/* Skills */}
//         {skills.length > 0 && (
//           <div className="flex flex-wrap gap-2 mt-2">
//             {skills.map((skill, index) => (
//               <span
//                 key={index}
//                 className="badge badge-outline badge-primary"
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Error Message */}
//         {message && (
//           <p className="text-error text-sm mt-2">{message}</p>
//         )}

//         {/* Actions */}
//         <div className="card-actions justify-between mt-5">

//           <button
//             className="btn btn-outline btn-error flex-1"
//             disabled={loading}
//             onClick={() => handleRequest("ignored")}
//           >
//             Ignore
//           </button>

//           <button
//             className="btn btn-primary flex-1"
//             disabled={loading}
//             onClick={() => handleRequest("interested")}
//           >
//             {loading ? (
//               <span className="loading loading-spinner loading-sm"></span>
//             ) : (
//               "Interested"
//             )}
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserCard;
