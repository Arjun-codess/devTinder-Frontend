import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constant";

const DeveloperProfile = () => {
  const { userId } = useParams();

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile/view/${userId}`, {
          withCredentials: true,
        });

        setProfile(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    getProfile();
  }, [userId]);

  if (!profile) return <h2>Loading...</h2>;

  return (
    <div className="flex justify-center mt-10 mb-10">
      <div className="card bg-base-100 shadow-xl w-96">
        <figure>
          <img
            src={profile.photoUrl}
            alt="Developer"
            className="w-full h-64 object-cover"
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title text-2xl">
            {profile.firstName} {profile.lastName}
          </h2>

          <p className="text-sm text-gray-500">
            {profile.age && `${profile.age} years old`}
            {profile.age && profile.gender && " • "}
            {profile.gender}
          </p>

          <div className="mt-3">
            <h3 className="font-bold text-lg">About</h3>
            <p className="text-sm">
              {profile.about || "No about information available"}
            </p>
          </div>

          <div className="mt-3">
            <h3 className="font-bold text-lg">Skills</h3>

            <div className="flex flex-wrap gap-2 mt-2">
              {profile.skills?.length > 0 ? (
                profile.skills.map((skill, index) => (
                  <span key={index} className="badge badge-primary p-3">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm">No skills added</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfile;
