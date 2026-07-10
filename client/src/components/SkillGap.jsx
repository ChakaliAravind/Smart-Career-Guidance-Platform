function SkillGap({ missingSkills }) {
  const totalSkills = missingSkills.length + 4; // Approximate total skills
  const completedSkills = totalSkills - missingSkills.length;
  const matchPercentage = Math.round(
    (completedSkills / totalSkills) * 100
  );

  return (
    <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4">
      <h4 className="text-red-600 font-bold text-lg mb-3">
        ❌ Skill Gap Analysis
      </h4>

      <p className="text-gray-700 mb-3">
        Skill Match:
        <span className="font-bold text-purple-600">
          {" "}
          {matchPercentage}%
        </span>
      </p>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div
          className="bg-red-500 h-3 rounded-full"
          style={{ width: `${100 - matchPercentage}%` }}
        ></div>
      </div>

      {missingSkills.length === 0 ? (
        <div className="text-green-600 font-semibold">
          🎉 Excellent! You already have all the required skills.
        </div>
      ) : (
        <>
          <p className="font-semibold text-gray-700 mb-2">
            Skills to Learn:
          </p>

          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill) => (
              <span
                key={skill}
                className="bg-red-100 text-red-700 px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

          <p className="mt-4 text-sm text-gray-600">
            📚 Focus on these skills to improve your career match.
          </p>
        </>
      )}
    </div>
  );
}

export default SkillGap;