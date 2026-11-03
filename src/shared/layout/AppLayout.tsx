import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export const AppLayout = () => {
  return (
    <div className="h-screen flex flex-col bg-slate-100">
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold">MDMS</h1>
        <div>Profile</div>
      </header>

      <div className="flex flex-1">
        <aside className="w-64 bg-white border-r p-4">
          <nav className="flex-flex-col gap-1 p-4">
            <Sidebar to="user" label="Dashboard" />
            <Sidebar to="bills" label="Bills & Payments"/>
          </nav>
        </aside>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
