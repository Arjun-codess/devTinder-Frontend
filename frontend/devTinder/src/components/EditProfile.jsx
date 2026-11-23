import { useState,useEffect } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, photoUrl, age, gender, about },
        { withCredentials: true },
      );
      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (error) {
      setError(error.response.data);
    }
  };


  return (
    <>
      <div className="flex justify-center items-center gap-10 my-10 px-4">
        <div className="w-full max-w-md">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-6">
            <h1 className="text-3xl font-bold text-center mb-4">
              Edit Profile
            </h1>

            <label className="label">First Name</label>
            <input
              type="text"
              value={firstName}
              className="input w-full"
              placeholder="First Name"
              onChange={(e) => setFirstName(e.target.value)}
            />

            <label className="label my-2">Last Name</label>
            <input
              type="text"
              value={lastName}
              className="input w-full"
              placeholder="Last Name"
              onChange={(e) => setLastName(e.target.value)}
            />

            <label className="label my-2">Photo URL</label>
            <input
              type="url"
              value={photoUrl}
              className="input w-full"
              placeholder="Photo URL"
              onChange={(e) => setPhotoUrl(e.target.value)}
            />

            <label className="label my-2">Age</label>
            <input
              type="number"
              value={age}
              className="input w-full"
              placeholder="Age"
              onChange={(e) => setAge(e.target.value)}
            />

            <label className="label my-2">Gender</label>
            <select
              value={gender}
              className="select w-full"
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <label className="label my-2">About</label>
            <textarea
              value={about}
              className="textarea w-full min-h-28 resize-y"
              placeholder="Tell us something about yourself..."
              onChange={(e) => setAbout(e.target.value)}
            />
            <p className="text-red-500">{error}</p>
            <button
              className="btn btn-neutral mt-4 w-full"
              onClick={saveProfile}
            >
              Save
            </button>
          </fieldset>
        </div>

        <div className="w-full max-w-sm flex justify-center items-center">
          <UserCard
            user={{ firstName, lastName, photoUrl, age, gender, about }}
          />
        </div>
      </div>
      {showToast && (
        <div className="toast toast-top toast-center z-50 mt-16">
          <div className="alert alert-success shadow-lg">
            <span>✓ Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
