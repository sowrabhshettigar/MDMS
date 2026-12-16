import { useNavigate } from "react-router-dom";
export const QuickActions = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <h2 className="mr-1 text-sm font-bold text-dark">Quick Actions</h2>
      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          onClick={() => navigate("/user/bills")}
        >
          Pay Bill
        </button>
        <button
          className="rounded-lg border border-secondary/60 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          onClick={() => navigate("/user/bills")}
        >
          View Bill History
        </button>
        <button
          className="rounded-lg border border-secondary/60 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          onClick={() => navigate("/user/bills")}
        >
          View detailed Usage
        </button>
        <button
          className="rounded-lg border border-secondary/60 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          onClick={() => navigate("/user/bills")}
        >
          Manage Notifications
        </button>
      </div>
    </div>
  );
};
