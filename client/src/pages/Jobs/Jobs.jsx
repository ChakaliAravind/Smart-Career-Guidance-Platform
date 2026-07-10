import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaBuilding,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaStar,
  FaBriefcase,
} from "react-icons/fa";
import jobData from "../../data/jobData";

function Jobs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-purple-700 text-center mb-2">
          Job Recommendations
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Explore jobs that match your skills and career interests.
        </p>
        <div className="mb-8">
  <input
    type="text"
    placeholder="Search by job title, company or skill..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
  />
</div>

        <div className="grid md:grid-cols-2 gap-6">
          {jobData
  .filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.skills.some((skill) =>
      skill.toLowerCase().includes(search.toLowerCase())
    )
  )
  .map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaBriefcase className="text-purple-600 text-3xl" />
                <h2 className="text-2xl font-bold text-purple-700">
                  {job.title}
                </h2>
              </div>

              <div className="space-y-3 text-gray-700">

                <p className="flex items-center gap-2">
                  <FaBuilding className="text-blue-500" />
                  <strong>Company:</strong> {job.company}
                </p>

                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-red-500" />
                  <strong>Location:</strong> {job.location}
                </p>

                <p className="flex items-center gap-2">
                  <FaMoneyBillWave className="text-green-500" />
                  <strong>Salary:</strong> {job.salary}
                </p>

                <p className="flex items-center gap-2">
                  <FaStar className="text-yellow-500" />
                  <strong>Match:</strong>
                  <span className="font-bold text-green-600">
                    {job.match}%
                  </span>
                </p>

              </div>

              <div className="mt-6">
                <h3 className="font-semibold mb-3">
                  Required Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  alert(`Application page for ${job.company} will be added soon.`)
                }
                className="mt-6 w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-700 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            ← Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}

export default Jobs;