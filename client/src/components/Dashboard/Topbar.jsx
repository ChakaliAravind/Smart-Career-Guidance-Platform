import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";

function Topbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-purple-700">
        Student Dashboard
      </h1>

      <div className="flex items-center gap-6">
        <Link
          to="/profile"
          className="flex items-center gap-2 text-gray-700 hover:text-purple-600"
        >
          <FaUserCircle className="text-2xl" />
          <span>{user?.fullName || "Student"}</span>
        </Link>

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Topbar;