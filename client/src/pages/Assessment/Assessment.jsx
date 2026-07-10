import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../../data/questions";
import axios from "axios";

function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));

  const navigate = useNavigate();

  const handleAnswer = (value) => {
    const updated = [...answers];
    updated[currentQuestion] = value;
    setAnswers(updated);
  };

  const nextQuestion = () => {
  if (answers[currentQuestion] === null) {
    alert("Please select an answer before continuing.");
    return;
  }

  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion(currentQuestion + 1);
  }
};

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const score = answers.reduce((sum, value) => sum + (value || 0), 0);

  const handleSubmit = async () => {
  if (answers[currentQuestion] === null) {
    alert("Please answer the last question.");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  // If not logged in, continue normally
  if (!user) {
    navigate("/result", {
      state: {
        score,
        answers,
        questions,
      },
    });
    return;
  }

  try {
    await axios.post(
  "https://smart-career-guidance-platform.onrender.com/api/assessments",
  {
    userId: user._id,
    score,
    career: "Career Assessment",
    skills: [],
  }
);
    navigate("/result", {
      state: {
        score,
        answers,
        questions,
      },
    });

  } catch (error) {
    console.error(error);
    alert("Failed to save assessment.");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-purple-600 mb-2">
          Career Assessment
        </h1>

        <p className="text-gray-500 mb-6">
          Question {currentQuestion + 1} of {questions.length}
<br />
<span className="text-sm text-purple-600 font-semibold">
  Please answer all questions carefully.
</span>
        </p>

        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-purple-600 h-3 rounded-full"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <h2 className="text-2xl font-semibold mb-8">
          {questions[currentQuestion].question}
        </h2>

        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((value) => (
            <label
              key={value}
              className="flex items-center gap-3 border rounded-lg p-4 hover:bg-purple-50 cursor-pointer"
            >
              <input
                type="radio"
                name="answer"
                checked={answers[currentQuestion] === value}
                onChange={() => handleAnswer(value)}
              />

              <span>
                {value}{" "}
                {[
                  "",
                  "Strongly Disagree",
                  "Disagree",
                  "Neutral",
                  "Agree",
                  "Strongly Agree",
                ][value]}
              </span>
            </label>
          ))}
        </div>

        <div className="flex justify-between mt-10">
          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className="bg-gray-300 px-6 py-2 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Assessment;