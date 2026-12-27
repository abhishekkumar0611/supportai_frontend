import { Building2, CheckCircle } from "lucide-react";

import type {
  OrganizationMembership,
} from "../organizationTypes";

interface OrganizationCardProps {
  membership: OrganizationMembership;
  isActive: boolean;
  onSelect: (organizationId: string) => void;
}

export default function OrganizationCard({
  membership,
  isActive,
  onSelect,
}: OrganizationCardProps) {
  const { organization, role } = membership;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
            <Building2 size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {organization.name}
            </h2>

            <p className="text-sm text-slate-500">
              {organization.email}
            </p>
          </div>
        </div>

        {isActive && (
          <CheckCircle
            size={22}
            className="text-green-600"
          />
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          {role.toUpperCase()}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {organization.plan.toUpperCase()}
        </span>
      </div>

      <button
        type="button"
        disabled={isActive}
        onClick={() => onSelect(organization._id)}
        className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
      >
        {isActive ? "Current Workspace" : "Switch Workspace"}
      </button>
    </div>
  );
}