// Lists the feature areas used to organize permissions.
export type Module =
  | 'PROJECT'
  | 'LABOUR'
  | 'COMPANY'
  | 'CUSTOMER'
  | 'ATTENDANCE'
  | 'PAYROLL'
  | 'INVENTORY'
  | 'SUPPLIER'
  | 'REPORT'
  | 'ROLE'
  | 'USER'
  | 'CONTRACTOR';

// Lists the operations a permission can grant within a module.
export type Action =
  | 'CREATE'
  | 'VIEW'
  | 'UPDATE'
  | 'DELETE'
  | 'APPROVE'
  | 'EXPORT'
  | 'ASSIGN';

// Pairs a module with an action that a role can grant.
export interface Permission {
  id: string;
  module: Module;
  action: Action;
  description: string | null;
}

// Represents a permission attached to an organization role.
export interface RolePermission {
  permission: Permission;
}

// Describes a global role template shared across organizations.
export interface BaseRole {
  id: string;
  name: string;
  description: string | null;
  isGlobal: boolean;
}

// Describes an organization role and its associated permissions.
export interface OrganizationRole {
  id: string;
  organizationId: string;
  roleId: string;
  role: BaseRole;
  createdAt: string;
  updatedAt: string;
  rolePermissions?: RolePermission[];
}

// Describes the API response for retrieving roles.
export interface GetRolesResponse {
  success: boolean;
  data: {
    roles: OrganizationRole[];
  };
}

// Describes the API response for retrieving a single role.
export interface GetRoleResponse {
  success: boolean;
  data: {
    role: OrganizationRole;
  };
}

// Describes the API response for retrieving global roles.
export interface GetGlobalRolesResponse {
  success: boolean;
  message: string;
  data: { roles: BaseRole[] };
}

// Describes the API response for retrieving a single global role.
export interface GetGlobalRoleResponse {
  success: boolean;
  message: string;
  data: { role: BaseRole };
}

// Describes the API response for retrieving permissions.
export interface GetPermissionsResponse {
  success: boolean;
  data: {
    permissions: Permission[];
  };
}

// Describes the fields sent when creating a role.
export interface CreateRoleRequest {
  name: string;
  description?: string;
  permissionIds: string[];
}

// Describes the fields that can be changed on a role.
export interface UpdateRoleRequest {
  name?: string;
  description?: string | null;
  permissionIds?: string[];
}

// UI specific helper type for grouping permissions by module in PermissionMatrix
// Groups permissions by module for the role editor.
export interface PermissionGroup {
  module: Module;
  permissions: Permission[];
}
