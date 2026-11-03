import { DashboardHeader } from "../components/DashboardHeader";
import { StatCard } from "../components/StatCard";
import { ConsumptionChart } from "../components/ConsumptionChart";
export default function Dashboard() {
  return (
    <div className="flex flex-col p-4">
      <div className=" p-4">
        <DashboardHeader />
      </div>
      <div className="grid grid-cols-3 ">
        <StatCard value="256 kWh" label="Current Consumption" />
        <StatCard value="256 kWh" label="Current Consumption" />
        <StatCard value="256 kWh" label="Current Consumption" />
        <StatCard value="256 kWh" label="Current Consumption" />
      </div>
      <div className=" flex flex-col p-4">
      <ConsumptionChart />
      </div>
    </div>
  );
}
