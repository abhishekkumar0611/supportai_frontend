import api from "../../../lib/api";

import type { ApiResponse } from "../../../types/api.types";

import type {
  OrganizationMembership,
  OrganizationsResponse,
} from "./organizationTypes";

import type {
  CreateOrganizationPayload,
  UpdateOrganizationPayload,
} from "./organizationTypes";



export const getMyOrganizations = async (): Promise<
  OrganizationMembership[]
> => {
  const response = await api.get<
    ApiResponse<OrganizationsResponse>
  >("/organizations");
  console.log("Organizations API response:", response.data);

  return response.data.data.organizations;
};

export const getOrganizationById = async (
  organizationId: string
) => {
  const response = await api.get<
    ApiResponse<OrganizationMembership>
  >(`/organizations/${organizationId}`);

  return response.data.data;
};


export const createOrganization = async (
  payload: CreateOrganizationPayload
) => {
  const response = await api.post<ApiResponse<unknown>>(
    "/organizations",
    payload
  );

  return response.data.data;
};

export const updateOrganization = async (
  organizationId: string,
  payload: UpdateOrganizationPayload
) => {
  const response = await api.patch<ApiResponse<unknown>>(
    `/organizations/${organizationId}`,
    payload
  );

  return response.data.data;
};