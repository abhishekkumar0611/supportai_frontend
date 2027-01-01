import { useState } from "react";
import type { FormEvent } from "react";

import { X } from "lucide-react";
import toast from "react-hot-toast";

import { updateOrganization } from "../../organizations/organizatioApi";

import type {
  OrganizationMembership,
} from "../organizationTypes";

import { useOrganization } from "../../../../hooks/userOrganization";

interface Props {
  membership: OrganizationMembership;
  onClose: () => void;
}

export default function EditOrganizationModal({
  membership,
  onClose,
}: Props) {
  const { fetchOrganizations } = useOrganization();

  const { organization } = membership;

  const [name, setName] = useState(organization.name);
  const [email, setEmail] = useState(organization.email);

  const [timezone, setTimezone] = useState(
    organization.settings?.timezone ?? "Asia/Kolkata"
  );

  const [language, setLanguage] = useState(
    organization.settings?.defaultLanguage ?? "en"
  );

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!name.trim() || loading) return;

    try {
      setLoading(true);

      await updateOrganization(organization._id, {
        name: name.trim(),
        email: email.trim(),
        settings: {
          timezone,
          defaultLanguage: language,
        },
      });

      await fetchOrganizations();

      toast.success("Organization updated successfully");

      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update organization");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="edit-title" className="text-xl font-bold">
            Edit Organization
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium">
            Organization Name

            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Organization Email

            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Timezone

            <input
              required
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            Default Language

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="es">Spanish</option>
            </select>
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}