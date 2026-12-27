import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import { OrganizationContext } from "./organizationContext";
import { useAuth } from "../hooks/useAuth";

import {
  getMyOrganizations,
} from "../features/auth/organizations/organizatioApi";

import type {
  OrganizationMembership,
} from "../features/auth/organizations/organizationTypes";

interface Props {
  children: ReactNode;
}

export default function OrganizationProvider({
  children,
}: Props) {
  const { user, isAuthenticated } = useAuth();

  const [organizations, setOrganizations] = useState<
    OrganizationMembership[]
  >([]);

  const [activeOrganization, setActiveOrganization] =
    useState<OrganizationMembership | null>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const storageKey = `supportai_org_${user?._id}`;

  // Fetch organizations
  const fetchOrganizations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getMyOrganizations();

      console.log("Organizations received by context:", data);
console.log("Is array:", Array.isArray(data));

setOrganizations(data);

      setOrganizations(data);

      if (data.length > 0) {
        const savedOrganizationId =
          localStorage.getItem(storageKey);

        const selected = data.find(
          (item) =>
            item.organization._id === savedOrganizationId
        );

        const currentOrganization = selected ?? data[0];

        setActiveOrganization(currentOrganization);

        localStorage.setItem(
          storageKey,
          currentOrganization.organization._id
        );
      } else {
        setActiveOrganization(null);
      }
    } catch (error) {
      console.error("Organization fetch error:", error);

      setOrganizations([]);
      setActiveOrganization(null);
      setError("Failed to fetch organizations");
    } finally {
      setLoading(false);
    }
  }, [storageKey]);

  // Fetch when authenticated
  useEffect(() => {
    if (isAuthenticated && user?._id) {
      void fetchOrganizations();
    } else {
      setOrganizations([]);
      setActiveOrganization(null);
      setError(null);
      setLoading(false);
    }
  }, [isAuthenticated, user?._id, fetchOrganizations]);

  // Switch organization
  const selectOrganization = useCallback(
    (id: string) => {
      const selected = organizations.find(
        (item) => item.organization._id === id
      );

      if (selected) {
        setActiveOrganization(selected);

        localStorage.setItem(
          storageKey,
          selected.organization._id
        );
      }
    },
    [organizations, storageKey]
  );

  return (
    <OrganizationContext.Provider
      value={{
        organizations,
        activeOrganization,
        organizationId:
          activeOrganization?.organization._id ?? null,
        loading,
        error,
        selectOrganization,
        fetchOrganizations,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
}