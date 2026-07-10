import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaUserGraduate,
  FaEnvelope,
  FaUniversity,
  FaCode,
  FaCalendarAlt,
  FaUserEdit,
} from "react-icons/fa";

function ProfileCard() {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/auth/profile/${loggedUser._id}`
      );

      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        Loading...
      </div>
    );
  }

  const initial = user.fullName.charAt(0).toUpperCase();

  let completed = 2; // Name + Email

  if (user.college) completed++;
  if (user.branch) completed++;
  if (user.year) completed++;

  const percentage = Math.round((completed / 5) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col items-center">

        <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl font-bold">
          {initial}
        </div>

        <h2 className="mt-4 text-xl font-bold text-gray-800">
          {user.fullName}
        </h2>

        <p className="text-gray-500 flex items-center gap-2 mt-2">
          <FaEnvelope />
          {user.email}
        </p>

        <div className="mt-5 w-full space-y-2 text-sm text-gray-700">

          <p className="flex items-center gap-2">
            <FaUniversity />
            {user.college || "College not added"}
          </p>

          <p className="flex items-center gap-2">
            <FaCode />
            {user.branch || "Branch not added"}
          </p>

          <p className="flex items-center gap-2">
            <FaCalendarAlt />
            {user.year || "Year not added"}
          </p>

          <p className="flex items-center gap-2">
            <FaUserGraduate />
            {user.role}
          </p>

        </div>

        <div className="mt-6 w-full">

          <div className="flex justify-between text-sm mb-2">
            <span>Profile Completion</span>
            <span className="font-semibold">
              {percentage}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-purple-600 h-3 rounded-full"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

        </div>

        <Link
          to="/profile"
          className="mt-6 flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          <FaUserEdit />
          Edit Profile
        </Link>

      </div>
    </div>
  );
}

export default ProfileCard;