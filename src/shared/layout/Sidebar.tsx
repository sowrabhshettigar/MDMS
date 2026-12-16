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
            ? "bg-accent font-semibold text-dark shadow-sm"
            : "text-white/85 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      <span>{label}</span>
    </NavLink>
  );
};
