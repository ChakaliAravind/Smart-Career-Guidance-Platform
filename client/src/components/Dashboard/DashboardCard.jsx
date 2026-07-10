import { Link } from "react-router-dom";
import {
  FaClipboardList,
  FaSearch,
  FaBookOpen,
  FaChartLine,
} from "react-icons/fa";

function DashboardCard({ title, description }) {
  let icon;
  let buttonText;
  let link;

  switch (title) {
    case "Career Assessment":
      icon = <FaClipboardList className="text-4xl text-blue-500" />;
      buttonText = "Start";
      link = "/assessment";
      break;

    case "Skill Gap Analysis":
      icon = <FaSearch className="text-4xl text-green-500" />;
      buttonText = "View";
      link = "/result";
      break;

    case "Learning Path":
      icon = <FaBookOpen className="text-4xl text-purple-500" />;
      buttonText = "Explore";
      link = "/career-details";
      break;

    case "Progress Tracker":
      icon = <FaChartLine className="text-4xl text-orange-500" />;
      buttonText = "History";
      link = "/history";
      break;

    default:
      icon = <FaClipboardList className="text-4xl text-gray-500" />;
      buttonText = "Open";
      link = "/dashboard";
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
      <div className="mb-4">{icon}</div>

      <h2 className="text-xl font-bold text-gray-800">{title}</h2>

      <p className="text-gray-600 mt-3 mb-6">{description}</p>

      <Link
  to={link}
  className="mt-6 inline-block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
>
  {buttonText}
</Link>
    </div>
  );
}

export default DashboardCard;