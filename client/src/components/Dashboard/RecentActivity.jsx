import {
  FaCheckCircle,
  FaClipboardList,
  FaBookOpen,
  FaCode,
} from "react-icons/fa";

function RecentActivity() {
  const activities = [
    {
      icon: <FaBookOpen className="text-blue-500" />,
      text: "Completed HTML Basics Course",
    },
    {
      icon: <FaClipboardList className="text-green-500" />,
      text: "Career Assessment Completed",
    },
    {
      icon: <FaCode className="text-purple-500" />,
      text: "JavaScript Quiz Completed",
    },
    {
      icon: <FaCheckCircle className="text-orange-500" />,
      text: "React Learning Path Unlocked",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b last:border-none pb-3"
          >
            <div className="text-xl">
              {activity.icon}
            </div>

            <p className="text-gray-700">
              {activity.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;