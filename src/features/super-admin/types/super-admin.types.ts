// Contains the headline totals displayed on the super-admin dashboard.
export interface PlatformSummaryStats {
  totalOrganizations: number;
  activeOrganizations: number;
  totalUsers: number;
  activeUsers: number;
  orgsGrowth: string;
  activeOrgsPercent: string;
  usersGrowth: string;
  activeUsersPercent: string;
}

// Describes an organization in the platform overview table.
export interface OrganizationOverviewItem {
  id: string;
  name: string;
  users: number;
  projects: number;
  labour: number;
  status: 'Active' | 'Suspended';
  created: string;
}

// Represents a single period in the platform growth chart.
export interface GrowthDataPoint {
  month: string;
  value: number;
}

// Contains user totals for the platform dashboard.
export interface UserOverviewStats {
  total: number;
  active: number;
  inactive: number;
  recentlyRegistered: number;
}

// Describes a user row in the platform overview.
export interface UserOverviewItem {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  joined: string;
  status: 'Active' | 'Inactive';
}

// Describes a platform activity feed entry.
export interface PlatformActivityItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
}

// Contains summary counts for global roles.
export interface GlobalRolesStats {
  totalRoles: number;
  totalPermissions: number;
}

// Describes a global role row displayed in the platform overview.
export interface GlobalRoleItem {
  id: string;
  name: string;
  organizationsUsing: number;
  status: 'Active' | 'Inactive';
}

// Describes one status entry in the platform health panel.
export interface SystemHealthItem {
  id: string;
  service: string;
  status: 'Operational' | 'Degraded' | 'Down';
  lastChecked: string;
}

// Describes a platform alert that needs follow-up.
export interface PlatformAttentionItem {
  id: string;
  message: string;
  type: 'warning' | 'info' | 'critical';
}

// Collects the data displayed by the super-admin dashboard.
export interface SuperAdminDashboardData {
  summary: PlatformSummaryStats;
  organizations: OrganizationOverviewItem[];
  growth: GrowthDataPoint[];
  userStats: UserOverviewStats;
  recentUsers: UserOverviewItem[];
  activity: PlatformActivityItem[];
  rolesStats: GlobalRolesStats;
  roles: GlobalRoleItem[];
  systemHealth: SystemHealthItem[];
  attentionRequired: PlatformAttentionItem[];
}
