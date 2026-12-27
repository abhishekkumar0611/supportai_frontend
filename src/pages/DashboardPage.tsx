import {
  Ticket,
  Users,
  UserRound,
  Bot,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useOrganization } from "../hooks/userOrganization";

interface StatCard {
  title: string;
  value: string;
  icon: LucideIcon;
}

const stats: StatCard[] = [
  {
    title: "Total Tickets",
    value: "--",
    icon: Ticket,
  },
  {
    title: "Team Members",
    value: "--",
    icon: Users,
  },
  {
    title: "Total Customers",
    value: "--",
    icon: UserRound,
  },
  {
    title: "AI Resolutions",
    value: "--",
    icon: Bot,
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  const {
    activeOrganization,
    loading,
  } = useOrganization();

  const organization = activeOrganization?.organization;

  if (loading) {
    return (
      <div className="p-6 text-slate-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Dashboard Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, {user?.name}
        </h1>

        <p className="mt-2 text-slate-500">
          {organization?.name
            ? `${organization.name} workspace overview`
            : "Your customer support workspace overview"}
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                {title}
              </span>

              <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-bold text-slate-900">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Ticket Activity */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Ticket Activity
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Ticket activity will appear here after API integration.
        </p>

        <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-10 text-center">
          <Ticket
            size={36}
            className="mx-auto text-slate-300"
          />

          <p className="mt-3 text-slate-500">
            No activity to display
          </p>
        </div>
      </section>

    </div>
  );
}