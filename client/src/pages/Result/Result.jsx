import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import careerData from "../../data/careerData";
import AnalyticsChart from "../../components/AnalyticsCharts";
import CareerCard from "../../components/CareerCard";
import saveAssessment from "../../utils/saveAssessment";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state?.score || 0;
  const answers = location.state?.answers || [];
  const questions = location.state?.questions || [];

  const categoryScores = {
    frontend: 0,
    backend: 0,
    uiux: 0,
    testing: 0,
  };

  questions.forEach((question, index) => {
    const answer = answers[index] || 0;
    categoryScores[question.category] += answer;
  });

  const userSkills = [];

  if (categoryScores.frontend >= 10)
    userSkills.push("HTML", "CSS", "JavaScript", "React");

  if (categoryScores.backend >= 10)
    userSkills.push("Node.js", "Express", "MongoDB");

  if (categoryScores.uiux >= 7)
    userSkills.push("Figma", "Wireframing");

  if (categoryScores.testing >= 7)
    userSkills.push("Manual Testing", "Bug Reporting");

  const recommendations = careerData
    .map((career) => {
      const matchedSkills = career.skills.filter((skill) =>
        userSkills.includes(skill)
      );

      const missingSkills = career.skills.filter(
        (skill) => !userSkills.includes(skill)
      );

      const match = Math.round(
        (matchedSkills.length / career.skills.length) * 100
      );

      return {
        ...career,
        match,
        matchedSkills,
        missingSkills,
      };
    })
    .sort((a, b) => b.match - a.match);
    useEffect(() => {
  if (recommendations.length > 0) {
    saveAssessment({
      score,
      career: recommendations[0].title,
      match: recommendations[0].match,
    });
  }
}, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-600">
            Assessment Completed 🎉
          </h1>

          <h2 className="text-6xl font-bold text-green-600 my-4">
            {score} / 50
          </h2>

          <p className="text-xl font-semibold mb-4">
            {score >= 40
              ? "🌟 Excellent Performance!"
              : score >= 30
              ? "👍 Good Job!"
              : score >= 20
              ? "🙂 Keep Learning!"
              : "📚 More Practice Recommended"}
          </p>

          <p className="text-gray-600">
            Questions Answered: {answers.filter((a) => a !== null).length}
          </p>

          <div className="w-full bg-gray-200 rounded-full h-4 mt-6">
            <div
              className="bg-green-500 h-4 rounded-full"
              style={{
                width: `${(score / 50) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <AnalyticsChart categoryScores={categoryScores} />

        <div className="bg-green-100 border border-green-300 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-green-700">
            🎯 Best Career Match
          </h2>

          <p className="text-xl mt-3">
            <strong>{recommendations[0]?.title}</strong>
          </p>

          <p className="mt-2">
            Match Percentage:
            <span className="font-bold text-green-700">
              {" "}
              {recommendations[0]?.match}%
            </span>
          </p>
        </div>

        <h2 className="text-3xl font-bold text-purple-700 mb-6">
          Career Recommendations
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {recommendations.map((career) => (
            <CareerCard key={career.title} career={career} />
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            ← Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}

export default Result;