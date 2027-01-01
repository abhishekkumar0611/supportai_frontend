import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import OrganizationsPage from "../features/auth/organizations/pages/OrganizationPage";
import DashboardPage from "../pages/DashboardPage";
import ModulePage from "../pages/ModulePage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

                    <Route
            path="/organizations"
            element={<OrganizationsPage />}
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
      </Route>

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}