export type OrganizationRole =
  | "owner"
  | "admin"
  | "manager"
  | "agent";

export interface Organization {
  _id: string;
  name: string;
  slug: string;
  email: string;
  logo: string;
  plan: string;
  status: string;

  settings: {
    timezone: string;
    defaultLanguage: string;
  };
}

export interface OrganizationMembership {
  membershipId: string;
  organization: Organization;
  role: OrganizationRole;
  permissions: string[];
}

export interface OrganizationsResponse {
  organizations: OrganizationMembership[];
  total: number;
}

export interface UpdateOrganizationPayload {
  name: string;
  email: string;
  settings: {
    timezone: string;
    defaultLanguage: string;
  };
}

export interface CreateOrganizationPayload {
  name: string;
  email: string;
}

export interface UpdateOrganizationPayload {
  name: string;
  email: string;
  settings: {
    timezone: string;
    defaultLanguage: string;
  };
}