function LearningRoadmap({ roadmap }) {
  const estimatedWeeks = roadmap.length;

  return (
    <div className="mt-6 border-t pt-5">
      <h4 className="text-blue-600 font-bold text-lg mb-4">
        📚 Personalized Learning Roadmap
      </h4>

      <p className="text-gray-600 mb-5">
        Follow these steps to become job-ready for this career.
      </p>

      <div className="space-y-4">
        {roadmap.map((step, index) => (
          <div
            key={index}
            className="flex items-start gap-4 bg-blue-50 rounded-lg p-4 hover:bg-blue-100 transition"
          >
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
              {index + 1}
            </div>

            <div>
              <h5 className="font-semibold">
                Step {index + 1}
              </h5>

              <p className="text-gray-700">
                {step}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
        <h5 className="font-bold text-green-700">
          ⏳ Estimated Completion Time
        </h5>

        <p className="mt-2 text-gray-700">
          Approximately <strong>{estimatedWeeks} weeks</strong> if you complete
          one roadmap step per week.
        </p>
      </div>

      <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <h5 className="font-bold text-yellow-700">
          💡 Career Tip
        </h5>

        <p className="mt-2 text-gray-700">
          Build at least <strong>2–3 real-world projects</strong> and upload them
          to GitHub before applying for internships or jobs.
        </p>
      </div>
    </div>
  );
}

export default LearningRoadmap;