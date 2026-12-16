import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "../shared/layout/AppLayout";
import Dashboard from "../features/end-user/pages/Dashboard";
import MyBills from "../features/end-user/pages/MyBills";
import BillDetails from "../features/end-user/pages/BillDetails";
export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/user" element={<AppLayout />}>
        <Route index element={<Dashboard />} />

        {/* bills route */}
        <Route path="bills">
          <Route index element={<MyBills />} />
          <Route path=":billId" element={<BillDetails />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/user" />} />
    </Routes>
  );
};
