import {
  Building2,
  Pencil,
  ArrowRightLeft,
  CheckCircle,
} from "lucide-react";

import type {
  OrganizationMembership,
} from "../organizationTypes";

interface Props {
  membership: OrganizationMembership;
  isActive: boolean;
  onSelect: (id: string) => void;
  onEdit: (membership: OrganizationMembership) => void;
}

export default function OrganizationCard({
  membership,
  isActive,
  onSelect,
  onEdit,
}: Props) {
  const { organization, role } = membership;

  const canEdit =
    role === "owner" || role === "admin";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
            <Building2 size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              {organization.name}
            </h2>

            <p className="text-sm text-slate-500">
              {organization.email}
            </p>
          </div>
        </div>

        {isActive && (
          <CheckCircle className="text-green-600" size={22} />
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
          {role.toUpperCase()}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
          {organization.plan.toUpperCase()}
        </span>

        <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
          {organization.status}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
        {canEdit && (
          <button
            type="button"
            onClick={() => onEdit(membership)}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"
          >
            <Pencil size={16} />
            Edit Details
          </button>
        )}

        {isActive ? (
          <span className="flex items-center gap-2 px-3 py-2 text-sm text-green-600">
            <CheckCircle size={16} />
            Current Workspace
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onSelect(organization._id)}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white"
          >
            <ArrowRightLeft size={16} />
            Switch
          </button>
        )}
      </div>
    </div>
  );
}