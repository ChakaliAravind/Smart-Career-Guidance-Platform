import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <aside className="w-64 bg-purple-700 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">
        SmartCareer
      </h2>

      <ul className="space-y-4">

        <li>
          <Link
            to="/dashboard"
            className="block hover:text-yellow-300"
          >
            🏠 Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/assessment"
            className="block hover:text-yellow-300"
          >
            📝 Assessment
          </Link>
        </li>

        <li>
          <Link
            to="/history"
            className="block hover:text-yellow-300"
          >
            📜 Assessment History
          </Link>
        </li>

        <li>
          <Link
            to="/result"
            className="block hover:text-yellow-300"
          >
            📊 Results
          </Link>
        </li>

        <li>
          <Link
            to="/jobs"
            className="block hover:text-yellow-300"
          >
            💼 Job Recommendations
          </Link>
        </li>

        <li>
          <Link
            to="/resume-analyzer"
            className="block hover:text-yellow-300"
          >
            📄 Resume Analyzer
          </Link>
        </li>

        <li>
          <button
            className="hover:text-yellow-300 text-left w-full"
            onClick={() =>
              alert("Skill Gap is shown after completing an assessment.")
            }
          >
            📈 Skill Gap
          </button>
        </li>

        <li>
          <button
            className="hover:text-yellow-300 text-left w-full"
            onClick={() =>
              alert("Learning Path is shown after completing an assessment.")
            }
          >
            📚 Learning Path
          </button>
        </li>

        <li>
          <Link
            to="/profile"
            className="block hover:text-yellow-300"
          >
            👤 Profile
          </Link>
        </li>

        <li>
          <button
            onClick={handleLogout}
            className="text-left w-full hover:text-red-300"
          >
            🚪 Logout
          </button>
        </li>

      </ul>
    </aside>
  );
}

export default Sidebar;