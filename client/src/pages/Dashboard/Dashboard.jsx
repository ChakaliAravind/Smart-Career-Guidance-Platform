import Sidebar from "../../components/Dashboard/Sidebar";
import Topbar from "../../components/Dashboard/Topbar";
import DashboardCard from "../../components/Dashboard/DashboardCard";
import StatsCards from "../../components/Dashboard/StatsCards";
import ProfileCard from "../../components/Dashboard/ProfileCard";
import RecentActivity from "../../components/Dashboard/RecentActivity";
import AssessmentChart from "../../components/Dashboard/AssessmentChart";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1">
        <Topbar />

        <div className="p-8 space-y-8">

          {/* Statistics */}
          <StatsCards />

<AssessmentChart />

<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* Left Section */}
            <div className="lg:col-span-2 space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DashboardCard
                  title="Career Assessment"
                  description="Take assessments to identify your strengths and career interests."
                />

                <DashboardCard
                  title="Skill Gap Analysis"
                  description="Discover missing skills required for your dream career."
                />

                <DashboardCard
                  title="Learning Path"
                  description="Get personalized learning recommendations."
                />

                <DashboardCard
                  title="Progress Tracker"
                  description="Monitor your learning journey."
                />
              </div>

              <RecentActivity />

            </div>

            {/* Right Section */}
            <div>
              <ProfileCard />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;