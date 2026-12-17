import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../shared/routes/ProtectedRoute";
import RoleGuard from "../shared/routes/RoleGuard";
import UnauthorizedPage from "../shared/components/UnauthorizedPage";

import { ConsumerLayout } from "../shared/layout/ConsumerLayout";
import { ZoneLayout } from "../shared/layout/ZoneLayout";
import { EnterpriseLayout } from "../shared/layout/EnterpriseLayout";

import { Login, ForgotPassword, ResetPassword } from "../features/auth/pages";
import ConsumerDashboard from "../features/end-user/pages/ConsumerDashboard";
import ZoneDashboard from "../features/zone/pages/ZoneDashboard";
import EnterpriseDashboard from "../features/enterprise/pages/EnterpriseDashboard";
import MyBills from "../features/end-user/pages/MyBills";
import BillDetails from "../features/end-user/pages/BillDetails";
export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/*Consumer*/}
      {/* <Route element={<RoleGuard allowedRoles={["CONSUMER"]} />}> */}
      <Route path="/consumer" element={<ConsumerLayout />}>
        <Route index element={<ConsumerDashboard />} />
        <Route path="bills">
          <Route index element={<MyBills />} />
          <Route path=":billId" element={<BillDetails />} />
        </Route>
      </Route>
      {/* </Route> */}

      {/*Zone*/}
      {/* <Route element={<RoleGuard allowedRoles={["ZONE_ADMIN"]} />}> */}
      <Route path="/zone" element={<ZoneLayout />}>
        <Route index element={<ZoneDashboard />} />
      </Route>
      {/* </Route> */}

      {/*Enterprise*/}
      {/* <Route element={<RoleGuard allowedRoles={["ENTERPRISE_ADMIN"]} />}> */}
      <Route path="/enterprise" element={<EnterpriseLayout />}>
        <Route index element={<EnterpriseDashboard />} />
      </Route>
      {/* </Route> */}

      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};
