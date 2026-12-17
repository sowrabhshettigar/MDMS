import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export const EnterpriseLayout = () => {
  return (
    <div className="flex h-screen flex-col bg-background text-dark">
      <header className="relative z-10 flex h-14 shrink-0 items-center justify-between bg-gradient-to-r from-dark via-primary to-secondary px-5 text-white shadow-md sm:px-7">
        <h1 className="text-lg font-bold tracking-wide">
          MDMS<span className="ml-1 text-accent">.</span>
        </h1>
        <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1 pl-1 pr-3 shadow-inner">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-dark">
            U
          </span>
          <span className="text-xs font-semibold">Profile</span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="w-64 border-r border-primary/30 bg-dark p-4">
          <nav className="flex-flex-col gap-1 p-4">
            <Sidebar to="user" label="Dashboard" />
            <Sidebar to="bills" label="Bills & Payments" />
            <Sidebar to="meter-data" label="Meter Data" />
            <Sidebar to="notifications" label="Alerts & Notifications" />
            <Sidebar to="settings" label="Profile & Settings" />
            <Sidebar to="logs" label="Logs" />
          </nav>
        </aside>
        <main className="min-h-0 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
