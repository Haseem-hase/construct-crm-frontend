// Describes an organization row returned by the platform API.
export interface Organization {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

// Describes the paging information for the organization list.
export interface OrganizationPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// Describes the search and pagination parameters sent to the organization API.
export interface OrganizationListQuery {
  search?: string;
  page: number;
  pageSize: number;
}

// Contains the matching organizations and their pagination information.
export interface OrganizationListResult {
  organizations: Organization[];
  pagination: OrganizationPagination;
}

// Describes the fields sent when creating a organization.
export interface CreateOrganizationRequest {
  organizationName: string;
  description?: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

// Describes the owner account returned after organization creation.
export interface OrganizationOwner {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  organizationId: string;
  organizationRoleId: string;
  createdAt: string;
  updatedAt: string;
}

// Contains the organization and owner created by the API.
export interface CreateOrganizationResult {
  organization: Organization;
  owner: OrganizationOwner;
}

// Wraps the API response with a success flag, message, and typed data.
export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}
