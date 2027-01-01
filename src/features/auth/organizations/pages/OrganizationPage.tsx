import { useState } from "react";
import { Building2, Plus } from "lucide-react";
import toast from "react-hot-toast";

import { useOrganization } from "../../../../hooks/userOrganization";

import OrganizationCard from "../components/OrganizationCard";
import CreateOrganizationModal from "../components/CtrateOrganizationModal";
import EditOrganizationModal from "../components/EditOrganizationModal";

import type {
  OrganizationMembership,
} from "../organizationTypes";

export default function OrganizationsPage() {
  const {
    organizations,
    activeOrganization,
    loading,
    error,
    selectOrganization,
    fetchOrganizations,
  } = useOrganization();

  const [showCreate, setShowCreate] = useState(false);

  const [editing, setEditing] =
    useState<OrganizationMembership | null>(null);

  const handleSwitch = (id: string) => {
    selectOrganization(id);
    toast.success("Workspace switched");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Organizations
          </h1>

          <p className="mt-2 text-slate-500">
            Manage and switch between your workspaces.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Organization
        </button>
      </div>

      {loading ? (
        <p className="text-slate-500">
          Loading organizations...
        </p>
      ) : error ? (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">
          <p>{error}</p>

          <button
            onClick={() => void fetchOrganizations()}
            className="mt-2 underline"
          >
            Retry
          </button>
        </div>
      ) : organizations.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <Building2
            size={40}
            className="mx-auto text-slate-400"
          />

          <p className="mt-3 text-slate-500">
            No organizations found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {organizations.map((membership) => (
            <OrganizationCard
              key={membership.membershipId}
              membership={membership}
              isActive={
                activeOrganization?.organization._id ===
                membership.organization._id
              }
              onSelect={handleSwitch}
              onEdit={setEditing}
            />
          ))}
        </div>
      )}

      {showCreate && (
        <CreateOrganizationModal
          onClose={() => setShowCreate(false)}
        />
      )}

      {editing && (
        <EditOrganizationModal
          key={editing.organization._id}
          membership={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}