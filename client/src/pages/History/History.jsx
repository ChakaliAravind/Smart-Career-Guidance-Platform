import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function History() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await axios.get(
        `http://localhost:5000/api/assessments/${user._id}`
      );

      setHistory(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-purple-700 text-center mb-2">
          📜 Assessment History
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Review all your previous career assessments.
        </p>

        {history.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-bold text-gray-700">
              No Assessment History
            </h2>

            <p className="text-gray-500 mt-3">
              Complete an assessment to see your results here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {history.map((item, index) => (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <h2 className="text-2xl font-bold text-purple-600">
                  Attempt #{history.length - index}
                </h2>

                <div className="mt-5 space-y-3">
                  <p>
                    <strong>📅 Date:</strong>{" "}
                    {new Date(item.createdAt).toLocaleString()}
                  </p>

                  <p>
                    <strong>🏆 Score:</strong> {item.score}/50
                  </p>

                  <p>
                    <strong>💼 Career:</strong> {item.career}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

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

export default History;