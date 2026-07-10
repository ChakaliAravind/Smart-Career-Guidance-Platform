import { useNavigate } from "react-router-dom";
import SkillGap from "./SkillGap";
import LearningRoadmap from "./LearningRoadmap";

function CareerCard({ career }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate("/career-details", {
          state: {
            career: career.title,
          },
        })
      }
      className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
    >
      <h3 className="text-2xl font-bold">
        {career.title}
      </h3>

      <div className="mt-4">
        <div className="flex justify-between">
          <span>Match</span>

          <span className="font-bold text-purple-600">
            {career.match}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-purple-600 h-3 rounded-full"
            style={{ width: `${career.match}%` }}
          />
        </div>
      </div>

      <div className="mt-5">
        <h4 className="text-green-600 font-bold">
          ✅ Your Skills
        </h4>

        <div className="flex flex-wrap gap-2 mt-2">
          {career.matchedSkills.length > 0 ? (
            career.matchedSkills.map((skill) => (
              <span
                key={skill}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-gray-500">No matching skills</p>
          )}
        </div>
      </div>

      <SkillGap missingSkills={career.missingSkills} />

      <LearningRoadmap roadmap={career.roadmap} />

      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate("/career-details", {
            state: {
              career: career.title,
            },
          });
        }}
        className="mt-6 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
      >
        View Career Details
      </button>
    </div>
  );
}

export default CareerCard;