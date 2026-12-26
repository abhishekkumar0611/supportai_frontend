import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/organizations": "Organizations",
  "/team": "Team Members",
  "/customers": "Customers",
  "/tickets": "Tickets",
  "/audit-logs": "Audit Logs",
};

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <Header
          title={pageTitles[pathname] || "SupportAI"}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}