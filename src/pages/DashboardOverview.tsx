import { MessageSquare, Users, Wallet, TrendingUp } from "lucide-react";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentCampaigns from "@/components/dashboard/RecentCampaigns";
import QuickActions from "@/components/dashboard/QuickActions";

const DashboardOverview = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Welcome back, Acme Corp 👋</h1>
        <p className="text-muted-foreground mt-1">Here's what's happening with your messaging today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Messages Sent" value="24,580" change="+12.5% from last month" changeType="positive" icon={MessageSquare} />
        <StatsCard title="Active Contacts" value="8,420" change="+340 this week" changeType="positive" icon={Users} />
        <StatsCard title="Credit Balance" value="₹12,500" change="2,100 credits remaining" changeType="neutral" icon={Wallet} />
        <StatsCard title="Delivery Rate" value="97.8%" change="+0.3% improvement" changeType="positive" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentCampaigns />
        </div>
        <QuickActions />
      </div>
    </div>
  );
};

export default DashboardOverview;
