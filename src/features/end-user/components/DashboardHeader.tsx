export const DashboardHeader = () => {
  return (
    <div className="flex w-full flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold text-white">Welcome User!</h1>

        <p className="text-sm text-white/85">As of Oct 5, 2025</p>

        <p className="text-sm font-medium text-accent">Bangalore North</p>
      </div>

      <div className="flex flex-col gap-1 sm:items-end">
        <p className="text-xs font-medium text-white/85">
          Last Synced at 10:30 PM
        </p>

        <p className="text-xs text-white/70">Data source: Smart Meter #1023</p>
      </div>
    </div>
  );
};

path:"/abc/def"
element: <DashboardHeader />