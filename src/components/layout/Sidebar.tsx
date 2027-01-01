import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  Users,
  UserRound,
  Ticket,
  ClipboardList,
  Headset,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

const navigation: NavigationItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Organizations",
    path: "/organizations",
    icon: Building2,
  },
  
  {
    label: "Team Members",
    path: "/team",
    icon: Users,
  },
  {
    label: "Customers",
    path: "/customers",
    icon: UserRound,
  },
  {
    label: "Tickets",
    path: "/tickets",
    icon: Ticket,
  },
  {
    label: "Audit Logs",
    path: "/audit-logs",
    icon: ClipboardList,
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  mobileOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-64 bg-slate-950 text-white
          transition-transform duration-200
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-5">
          <div className="rounded-xl bg-indigo-600 p-2.5">
            <Headset size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              SupportAI
            </h1>

            <p className="text-xs text-slate-400">
              AI Support Platform
            </p>
          </div>
        </div>

        <nav className="space-y-2 p-4">
          <p className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3
                text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}