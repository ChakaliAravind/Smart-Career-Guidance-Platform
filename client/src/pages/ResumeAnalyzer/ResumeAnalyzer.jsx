import { useState } from "react";
import { useNavigate } from "react-router-dom";
import resumeKeywords from "../../data/resumeKeywords";

function ResumeAnalyzer() {
  const navigate = useNavigate();

  const [resume, setResume] = useState("");
  const [result, setResult] = useState(null);

  const analyzeResume = () => {
    if (!resume.trim()) {
      alert("Please paste your resume.");
      return;
    }

    const text = resume.toLowerCase();

    let bestCareer = "";
    let highestMatch = 0;
    let detectedSkills = [];
    let missingSkills = [];

    Object.entries(resumeKeywords).forEach(([career, skills]) => {
      const matched = skills.filter((skill) => text.includes(skill));
      const missing = skills.filter((skill) => !text.includes(skill));

      const percentage = Math.round(
        (matched.length / skills.length) * 100
      );

      if (percentage > highestMatch) {
        highestMatch = percentage;
        bestCareer = career;
        detectedSkills = matched;
        missingSkills = missing;
      }
    });

    const resumeScore = Math.min(
  100,
  highestMatch + detectedSkills.length * 5
);

let strengths = [];

if (detectedSkills.length >= 5) {
  strengths.push("Strong technical skill coverage");
}

if (highestMatch >= 70) {
  strengths.push("Excellent career alignment");
}

if (text.includes("project")) {
  strengths.push("Project experience mentioned");
}

if (text.includes("github")) {
  strengths.push("GitHub profile included");
}

setResult({
  career: bestCareer,
  percentage: highestMatch,
  resumeScore,
  detectedSkills,
  missingSkills,
  strengths,
});
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-purple-700 text-center">
          📄 Resume Analyzer
        </h1>

        <p className="text-center text-gray-600 mt-2 mb-8">
          Paste your resume below and discover your best career match.
        </p>

        <textarea
          rows={12}
          placeholder="Paste your resume here..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          className="w-full rounded-xl border p-5 focus:ring-2 focus:ring-purple-500"
        />

        <button
          onClick={analyzeResume}
          className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700"
        >
          Analyze Resume
        </button>

        {result && (
          <div className="mt-10 bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-3xl font-bold text-green-600">
              🎯 Best Career Match
            </h2>

            <p className="text-2xl mt-3">
              {result.career}
            </p>

            <p className="text-xl font-bold text-purple-600 mt-2">
              Match: {result.percentage}%
            </p>
            <div className="mt-5">
  <p className="text-xl font-bold">
    Resume Score: {result.resumeScore}/100
  </p>

  <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
    <div
      className="bg-green-500 h-3 rounded-full"
      style={{ width: `${result.resumeScore}%` }}
    ></div>
  </div>
</div>

            <div className="mt-8">

              <h3 className="text-xl font-bold text-green-600">
                ✅ Skills Found
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">
                {result.detectedSkills.length > 0 ? (
                  result.detectedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No matching skills detected.</p>
                )}
              </div>

            </div>
            <div className="mt-8">
  <h3 className="text-xl font-bold text-blue-600">
    💪 Strengths
  </h3>

  {result.strengths.length > 0 ? (
    <ul className="list-disc ml-6 mt-3 space-y-2">
      {result.strengths.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ) : (
    <p className="mt-3">
      Add more projects and technical skills.
    </p>
  )}
</div>

            <div className="mt-8">

              <h3 className="text-xl font-bold text-red-600">
                ❌ Missing Skills
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">
                {result.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-5">
              <h3 className="font-bold text-yellow-700">
                💡 Recommendation
              </h3>

              <p className="mt-2">
                Learn the missing skills, build 2–3 real-world projects, and
                upload them to GitHub to improve your career opportunities.
              </p>
            </div>

          </div>
        )}

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-700 text-white px-8 py-3 rounded-lg hover:bg-gray-800"
          >
            ← Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}

export default ResumeAnalyzer;