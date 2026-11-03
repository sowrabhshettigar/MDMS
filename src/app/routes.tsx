import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "../shared/layout/AppLayout";
import Dashboard from "../features/end-user/pages/Dashboard";
export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/user" element={<AppLayout/>}>
        <Route index element={<Dashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/user" />} />
    </Routes>
  );
};
