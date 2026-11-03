import { NavLink } from "react-router-dom";

type Props = {
  to: string;
  label: string;
};

export const Sidebar = ({ to, label }: Props) => {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-2
        ${
          isActive
            ? "bg-blue-100 text-blue-700"
            : "text-slate-600 hover:bg-slate-100"
        }`
      }
    >
      <span>{label}</span>
    </NavLink>
  );
};
