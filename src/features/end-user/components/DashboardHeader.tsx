export const DashboardHeader = () => {
  return (
    <div className="flex h-20 w-full items-center justify-between">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold">Welcome User!</h1>

        <p className="text-base text-slate-600">As of Oct 5, 2025</p>

        <p className="text-base text-slate-600">Bangalore North</p>
      </div>

      <div className="flex flex-col">
        <p className="text-base text-slate-600">Last Synced at 10:30 PM</p>

        <p className="text-base text-slate-600">
          Data source: Smart Meter #1023
        </p>
      </div>
    </div>
  );
};
