import { Building2 } from "lucide-react";

import { useOrganization } from "../../../../hooks/userOrganization";

import OrganizationCard from "../components/OrganizationCard";

export default function OrganizationsPage() {
  const {
    organizations,
    activeOrganization,
    loading,
    error,
    selectOrganization,
    fetchOrganizations,
  } = useOrganization();

  if (loading) {
    return (
      <div className="p-6 text-slate-500">
        Loading organizations...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-600">
        <p>{error}</p>

        <button
          type="button"
          onClick={() => void fetchOrganizations()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Organizations
        </h1>

        <p className="mt-2 text-slate-500">
          Manage and switch between your workspaces.
        </p>
      </div>

      {organizations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <Building2
            size={40}
            className="mx-auto text-slate-400"
          />

          <p className="mt-3 text-slate-500">
            No organizations found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {organizations.map((membership) => (
            <OrganizationCard
              key={membership.membershipId}
              membership={membership}
              isActive={
                activeOrganization?.organization._id ===
                membership.organization._id
              }
              onSelect={selectOrganization}
            />
          ))}
        </div>
      )}
    </div>
  );
}