import { DashboardHeader } from "../components/DashboardHeader";
import { StatCard } from "../components/StatCard";
import { ConsumptionChart } from "../components/ConsumptionChart";
import { QuickActions } from "../components/QuickActions";
export default function ConsumerDashboard() {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3 bg-gradient-to-br from-background via-background to-accent/10 p-3 text-dark sm:p-4">
      <div className="shrink-0 overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-4 text-white shadow-md sm:px-6 sm:py-4">
        <DashboardHeader />
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard value="256 kWh" label="Current Consumption" />
        <StatCard value="₹1,230 Due on 12 Oct" label="This Month’s Bill" />
        <StatCard value="₹120 Pending" label="Outstanding Balance" />
        <StatCard value="Paid ₹1,200 on 10 Sep" label="Last Payment" />
      </div>
      <div className="shrink-0 rounded-2xl border border-accent/25 bg-surface px-4 py-2 shadow-sm sm:px-5">
        <QuickActions />
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-accent/20 bg-surface p-3 shadow-md sm:p-4">
        <ConsumptionChart />
      </div>
    </div>
  );
}
