import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function AssessmentChart() {
  const history =
    JSON.parse(localStorage.getItem("assessmentHistory")) || [];

  const data = history.map((item, index) => ({
    attempt: `A${index + 1}`,
    score: item.score,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Assessment Progress
      </h2>

      {data.length === 0 ? (
        <p className="text-gray-500">
          No assessment data available.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="attempt" />

            <YAxis domain={[0, 50]} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#7c3aed"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default AssessmentChart;