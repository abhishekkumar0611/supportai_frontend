import { createContext } from "react";

import type {
  OrganizationMembership,
} from "../features/auth/organizations/organizationTypes";

interface OrganizationContextType {
  organizations: OrganizationMembership[];

  activeOrganization: OrganizationMembership | null;

  organizationId: string | null;

  loading: boolean;

  error: string | null;

  selectOrganization: (id: string) => void;

  fetchOrganizations: () => Promise<void>;
}

export const OrganizationContext =
  createContext<OrganizationContextType | undefined>(
    undefined
  );