import WelcomeSection from "../../components/dashboard/WelcomeSection";
import StatsCards from "../../components/dashboard/StatsCards";
import PopularTools from "../../components/dashboard/PopularTools";
import RecentFiles from "../../components/dashboard/RecentFiles";

function Dashboard() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8">
      <WelcomeSection />
      <StatsCards />
      <PopularTools />
      <RecentFiles />
    </div>
  );
}

export default Dashboard;