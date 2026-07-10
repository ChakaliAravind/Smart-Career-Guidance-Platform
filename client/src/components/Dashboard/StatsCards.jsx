import { useEffect, useState } from "react";
import axios from "axios";

function StatsCards() {
  const [stats, setStats] = useState({
    assessments: 0,
    skills: 0,
    latestScore: 0,
    streak: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await axios.get(
        `http://localhost:5000/api/assessments/stats/${user._id}`
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Assessments Taken",
      value: stats.assessments,
      color: "bg-blue-500",
    },
    {
      title: "Skills Identified",
      value: stats.skills,
      color: "bg-green-500",
    },
    {
      title: "Career Score",
      value: `${stats.latestScore}/50`,
      color: "bg-purple-500",
    },
    {
      title: "Learning Streak",
      value: `${stats.streak} Days`,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((item, index) => (
        <div
          key={index}
          className={`${item.color} text-white rounded-xl shadow-lg p-6`}
        >
          <h3 className="text-lg">{item.title}</h3>

          <p className="text-3xl font-bold mt-3">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;