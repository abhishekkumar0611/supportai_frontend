import { useState } from "react";
import type { FormEvent } from "react";

import { X } from "lucide-react";
import toast from "react-hot-toast";

import { createOrganization } from "../../organizations/organizatioApi";
import { useOrganization } from "../../../../hooks/userOrganization";

interface Props {
  onClose: () => void;
}

export default function CreateOrganizationModal({
  onClose,
}: Props) {
  const { fetchOrganizations } = useOrganization();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!name.trim() || loading) return;

    try {
      setLoading(true);

      await createOrganization({
        name: name.trim(),
        email: email.trim(),
      });

      await fetchOrganizations();

      toast.success("Organization created successfully");

      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create organization");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-title"
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="create-title" className="text-xl font-bold">
            Create Organization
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
          <div>
            <label className="mb-2 block text-sm font-medium">
              Organization Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter organization name"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
            </label>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Organization Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter organization email"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
            </label>
          </div>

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
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}