import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaGraduationCap,
  FaTools,
  FaBullseye,
  FaSave,
} from "react-icons/fa";

function Profile() {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    careerGoal: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
  `https://smart-career-guidance-platform.onrender.com/api/auth/profile/${loggedUser._id}`
);

      setProfile({
        name: res.data.fullName,
        email: res.data.email,
        education: `${res.data.college} ${res.data.branch} ${res.data.year}`.trim(),
        skills: "",
        careerGoal: "",
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    const educationParts = profile.education.split(" ");

    try {
      const res = await axios.put(
  `https://smart-career-guidance-platform.onrender.com/api/auth/profile/${loggedUser._id}`,
  {
    college: educationParts[0] || "",
    branch: educationParts[1] || "",
    year: educationParts.slice(2).join(" ") || "",
  }
);

      localStorage.setItem("user", JSON.stringify(res.data.user));

setProfile({
  ...profile,
  name: res.data.user.fullName,
  email: res.data.user.email,
});

alert("Profile Updated Successfully!");

    } catch (error) {
      console.log(error);
      alert("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-purple-700 text-center">
          User Profile
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Complete your profile to receive personalized career recommendations.
        </p>

        <div className="flex justify-center mb-8">
          <div className="w-28 h-28 rounded-full bg-purple-600 flex items-center justify-center text-white text-5xl">
            <FaUser />
          </div>
        </div>

        <div className="space-y-5">

          <div>
            <label className="font-semibold flex items-center gap-2 mb-2">
              <FaUser />
              Full Name
            </label>

            <input
              type="text"
              value={profile.name}
              disabled
              className="w-full border rounded-lg p-3 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-semibold flex items-center gap-2 mb-2">
              <FaEnvelope />
              Email
            </label>

            <input
              type="email"
              value={profile.email}
              disabled
              className="w-full border rounded-lg p-3 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-semibold flex items-center gap-2 mb-2">
              <FaGraduationCap />
              Education
            </label>

            <input
              type="text"
              name="education"
              value={profile.education}
              onChange={handleChange}
              placeholder="Example: ABCCollege CSE FinalYear"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="font-semibold flex items-center gap-2 mb-2">
              <FaTools />
              Skills
            </label>

            <input
              type="text"
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="HTML, CSS, JavaScript, React"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="font-semibold flex items-center gap-2 mb-2">
              <FaBullseye />
              Career Goal
            </label>

            <input
              type="text"
              name="careerGoal"
              value={profile.careerGoal}
              onChange={handleChange}
              placeholder="Full Stack Developer"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
          >
            <FaSave />
            Save Profile
          </button>

        </div>

      </div>
    </div>
  );
}

export default Profile;