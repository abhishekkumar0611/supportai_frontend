import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import DashboardPage from "../pages/DashboardPage";
import ModulePage from "../pages/ModulePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        <Route
          path="/organizations"
          element={
            <ModulePage
              title="Organizations"
              description="Manage your organizations."
            />
          }
        />

        <Route
          path="/team"
          element={
            <ModulePage
              title="Team Members"
              description="Manage members and invitations."
            />
          }
        />

        <Route
          path="/customers"
          element={
            <ModulePage
              title="Customers"
              description="Manage customer records."
            />
          }
        />

        <Route
          path="/tickets"
          element={
            <ModulePage
              title="Tickets"
              description="Manage support tickets."
            />
          }
        />

        <Route
          path="/audit-logs"
          element={
            <ModulePage
              title="Audit Logs"
              description="Review organization activity."
            />
          }
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}