import { Settings } from "lucide-react";

import { useOrganization } from "../../../../hooks/userOrganization";

import OrganizationSettingsForm from "../components/OrganizationSettingForm";

export default function OrganizationSettingsPage() {
  const {
    activeOrganization,
    loading,
    error,
  } = useOrganization();

  if (loading) {
    return <p>Loading organization settings...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!activeOrganization) {
    return <p>No organization selected.</p>;
  }

  const { organization, role } = activeOrganization;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="text-indigo-600" size={30} />

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Organization Settings
          </h1>

          <p className="mt-1 text-slate-500">
            Manage your workspace settings.
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">
          {organization.name}
        </h2>

        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">
            {role.toUpperCase()}
          </span>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
            {organization.status}
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
            {organization.plan.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold">
          General Settings
        </h2>

        <OrganizationSettingsForm
          key={organization._id}
        />
      </div>
    </div>
  );
}