import PageContainer from "../../components/ui/PageContainer";

import HeroSection from "./HeroSection";
import Statistics from "./Statistics";
import QuickActions from "./QuickActions";
import RecentActivity from "./RecentActivity";

function Dashboard() {
  return (
    <PageContainer>

      <div className="space-y-12">

        <HeroSection />

        <Statistics />

        <QuickActions />

        <RecentActivity />

      </div>

    </PageContainer>
  );
}

export default Dashboard;