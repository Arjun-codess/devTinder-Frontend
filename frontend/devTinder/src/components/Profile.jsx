// import { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import axios from "axios";
// import { BASE_URL } from "../utils/constant";
// import { updateUser } from "../utils/userSlice";

// const Profile = () => {
//   const user = useSelector((store) => store.user);
//   const dispatch = useDispatch();

//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     age: "",
//     gender: "",
//     about: "",
//     photoUrl: "",
//     skills: [],
//   });

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         firstName: user.firstName || "",
//         lastName: user.lastName || "",
//         age: user.age || "",
//         gender: user.gender || "",
//         about: user.about || "",
//         photoUrl: user.photoUrl || "",
//         skills: user.skills || [],
//       });
//     }
//   }, [user]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSkills = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       skills: e.target.value
//         .split(",")
//         .map((skill) => skill.trim())
//         .filter(Boolean),
//     }));
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setMessage("");

//       const res = await axios.patch(
//         BASE_URL + "/profile/edit",
//         {
//           ...formData,
//           age: Number(formData.age),
//         },
//         { withCredentials: true }
//       );

//       dispatch(updateUser(res.data.user));

//       setIsEditing(false);
//       setMessage("Profile updated successfully!");
//     } catch (error) {
//       setMessage(
//         error.response?.data?.message ||
//         "Unable to update profile."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData({
//       firstName: user.firstName || "",
//       lastName: user.lastName || "",
//       age: user.age || "",
//       gender: user.gender || "",
//       about: user.about || "",
//       photoUrl: user.photoUrl || "",
//       skills: user.skills || [],
//     });

//     setIsEditing(false);
//     setMessage("");
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen flex justify-center items-center bg-[#080D1B]">
//         <span className="loading loading-spinner loading-lg text-indigo-400"></span>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#080D1B] text-white px-4 py-10 md:px-10">

//       <div className="max-w-7xl mx-auto mb-10">

//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

//           <div>
//             <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">
//               DevTinder / Account
//             </p>

//             <h1 className="text-3xl md:text-4xl font-bold mt-2">
//               My Profile
//             </h1>

//             <p className="text-gray-400 mt-2">
//               Manage your identity and showcase your skills.
//             </p>
//           </div>

//           {!isEditing && (
//             <button
//               onClick={() => {
//                 setIsEditing(true);
//                 setMessage("");
//               }}
//               className="btn border-0 bg-indigo-600 hover:bg-indigo-500 text-white px-7"
//             >
//               ✏️ Edit Profile
//             </button>
//           )}

//         </div>

//         {message && (
//           <div className="mt-5 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
//             {message}
//           </div>
//         )}

//       </div>

//       {/* MAIN CONTENT */}
//       <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">

//         {/* LEFT SIDE - FORM */}
//         <div className="lg:col-span-3 ">

//           <div className="bg-[#111A2E] border border-white rounded-3xl p-6 md:p-8 shadow-2xl ">

//             <div className="flex justify-between items-center mb-8">

//               <div>
//                 <h2 className="text-xl font-bold">
//                   Personal Information
//                 </h2>

//                 <p className="text-gray-400 text-sm mt-1">
//                   Update your profile details
//                 </p>
//               </div>

//               <span className="badge badge-outline border-indigo-400 text-indigo-300">
//                 {isEditing ? "Editing" : "View mode"}
//               </span>

//             </div>

//             <form onSubmit={handleSave} className="space-y-6">

//               {/* NAME */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                 <div>
//                   <label className="block text-sm text-gray-400 mb-2">
//                     First Name
//                   </label>

//                   <input
//                     name="firstName"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="input w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                     placeholder="First name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm text-gray-400 mb-2">
//                     Last Name
//                   </label>

//                   <input
//                     name="lastName"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="input w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                     placeholder="Last name"
//                   />
//                 </div>

//               </div>

//               {/* AGE AND GENDER */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                 <div>
//                   <label className="block text-sm text-gray-400 mb-2">
//                     Age
//                   </label>

//                   <input
//                     type="number"
//                     name="age"
//                     value={formData.age}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     min="18"
//                     className="input w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                     placeholder="Your age"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm text-gray-400 mb-2">
//                     Gender
//                   </label>

//                   <select
//                     name="gender"
//                     value={formData.gender}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     className="select w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                   >
//                     <option value="">Select gender</option>
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                     <option value="other">Other</option>
//                   </select>
//                 </div>

//               </div>

//               {/* PHOTO URL */}
//               <div>
//                 <label className="block text-sm text-gray-400 mb-2">
//                   Profile Image URL
//                 </label>

//                 <input
//                   type="url"
//                   name="photoUrl"
//                   value={formData.photoUrl}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   className="input w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                   placeholder="https://example.com/image.jpg"
//                 />
//               </div>

//               {/* ABOUT */}
//               <div>
//                 <label className="block text-sm text-gray-400 mb-2">
//                   About Me
//                 </label>

//                 <textarea
//                   name="about"
//                   value={formData.about}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   rows="4"
//                   maxLength={500}
//                   className="textarea w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 resize-none disabled:opacity-70"
//                   placeholder="Tell something interesting about yourself..."
//                 />

//                 <p className="text-right text-xs text-gray-500 mt-1">
//                   {formData.about.length}/500
//                 </p>
//               </div>

//               {/* SKILLS */}
//               <div>
//                 <label className="block text-sm text-gray-400 mb-2">
//                   Your Skills
//                 </label>

//                 <input
//                   value={formData.skills.join(", ")}
//                   onChange={handleSkills}
//                   disabled={!isEditing}
//                   className="input w-full bg-[#0B1222] border-white/10 focus:border-indigo-500 disabled:opacity-70"
//                   placeholder="React, Node.js, MongoDB..."
//                 />

//                 <div className="flex flex-wrap gap-2 mt-3">
//                   {formData.skills.map((skill, index) => (
//                     <span
//                       key={index}
//                       className="px-3 py-1 rounded-full text-xs bg-indigo-500/15 border border-indigo-500/30 text-indigo-300"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* ACTIONS */}
//               {isEditing && (
//                 <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-white/10">

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="btn flex-1 bg-indigo-600 hover:bg-indigo-500 border-0 text-white"
//                   >
//                     {loading ? (
//                       <span className="loading loading-spinner loading-sm"></span>
//                     ) : (
//                       "Save Changes"
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleCancel}
//                     disabled={loading}
//                     className="btn flex-1 bg-white/5 hover:bg-white/10 border-white/10 text-white"
//                   >
//                     Cancel
//                   </button>

//                 </div>
//               )}

//             </form>
//           </div>
//         </div>

//         {/* RIGHT SIDE - LIVE PREVIEW */}
//         <div className="lg:col-span-2">

//           <div className="sticky top-24">

//             <div className="flex justify-between items-center mb-5">
//               <h2 className="text-xl font-bold">
//                 Profile Preview
//               </h2>

//               <span className="text-xs text-green-400">
//                 ● Live Preview
//               </span>
//             </div>

//             <div className="bg-[#111A2E] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

//               {/* COVER */}
//               <div className="h-36 bg-linear-to-r from-indigo-700 via-purple-700 to-blue-600 relative">

//                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]"></div>

//               </div>

//               {/* AVATAR */}
//               <div className="px-6">

//                 <div className="-mt-16 relative inline-block">

//                   <img
//                     src={
//                       formData.photoUrl ||
//                       "https://placehold.co/160x160?text=User"
//                     }
//                     onError={(e) => {
//                       e.currentTarget.src =
//                         "https://placehold.co/160x160?text=User";
//                     }}
//                     alt="Profile"
//                     className="w-32 h-32 rounded-2xl object-cover border-4 border-[#111A2E] bg-[#0B1222]"
//                   />

//                   <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-[#111A2E]"></span>

//                 </div>

//                 {/* USER DETAILS */}
//                 <div className="mt-5">

//                   <h2 className="text-2xl font-bold wrap-break-words">
//                     {formData.firstName || "Your Name"}{" "}
//                     {formData.lastName}
//                   </h2>

//                   <p className="text-gray-400 text-sm mt-2">
//                     {[
//                       formData.age && `${formData.age} years`,
//                       formData.gender,
//                     ].filter(Boolean).join(" • ") || "Add your details"}
//                   </p>

//                   <div className="h-px bg-white/10 my-6"></div>

//                   <h3 className="font-semibold text-gray-200 mb-2">
//                     About Me
//                   </h3>

//                   <p className="text-gray-400 text-sm leading-7 wrap-break-words whitespace-pre-wrap">
//                     {formData.about ||
//                       "Your introduction will appear here. Tell people about yourself!"}
//                   </p>

//                   {/* SKILLS */}
//                   <h3 className="font-semibold text-gray-200 mt-7 mb-3">
//                     Skills & Technologies
//                   </h3>

//                   <div className="flex flex-wrap gap-2">

//                     {formData.skills.length > 0 ? (
//                       formData.skills.map((skill, index) => (
//                         <span
//                           key={index}
//                           className="px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium"
//                         >
//                           {skill}
//                         </span>
//                       ))
//                     ) : (
//                       <p className="text-gray-500 text-sm">
//                         No skills added yet.
//                       </p>
//                     )}

//                   </div>

//                   {/* FOOTER */}
//                   <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">

//                     <span className="text-gray-500 text-xs">
//                       DEV TINDER MEMBER
//                     </span>

//                     <span className="text-indigo-400 text-sm font-semibold">
//                       ✦ Profile
//                     </span>

//                   </div>

//                 </div>
//               </div>

//             </div>

//             <p className="text-center text-gray-500 text-xs mt-5">
//               Changes appear here instantly as you edit.
//             </p>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Profile;

import EditProfile from './EditProfile'
import { useSelector } from 'react-redux'

const Profile = () => {
  const user = useSelector((store) => store.user)
  return(
    user && (<div>
      <EditProfile user = {user}/>
    </div>)
  )
}

export default Profile