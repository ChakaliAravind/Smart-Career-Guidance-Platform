import { useLocation, useNavigate } from "react-router-dom";
import careerDetails from "../../data/careerDetails";

function CareerDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const careerTitle = location.state?.career;

  const career = careerDetails[careerTitle];

  if (!career) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Career Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-gray-200 px-4 py-2 rounded-lg"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          {careerTitle}
        </h1>

        <p className="text-gray-700 mb-8">
          {career.description}
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-purple-50 rounded-xl p-5">
            <h2 className="text-xl font-bold mb-3">
              💰 Average Salary
            </h2>

            <p>{career.salary}</p>
          </div>

          <div className="bg-green-50 rounded-xl p-5">
            <h2 className="text-xl font-bold mb-3">
              📈 Job Demand
            </h2>

            <p>{career.demand}</p>
          </div>

        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">
            🛠 Required Skills
          </h2>

          <div className="flex flex-wrap gap-3">
            {career.skills.map((skill) => (
              <span
                key={skill}
                className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">
            📚 Recommended Courses
          </h2>

          <ul className="list-disc ml-6 space-y-2">
            {career.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">
            🌐 Useful Websites
          </h2>

          <ul className="list-disc ml-6 space-y-2">
            {career.websites.map((site) => (
              <li key={site}>{site}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default CareerDetails;