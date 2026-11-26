// Contains the top-level totals shown in the dashboard summary.
export interface SummaryStats {
  customers: number;
  projects: number;
  contractors: number;
  labour: number;
}

// Contains workforce totals grouped by availability.
export interface LabourAvailability {
  total: number;
  assigned: number;
  available: number;
  inactive: number;
}

// Contains project counts grouped by status.
export interface ProjectStatusData {
  total: number;
  planning: number;
  active: number;
  completed: number;
}

// Describes a project row shown in the progress panel.
export interface ProjectProgressItem {
  id: string;
  name: string;
  progress: number;
}

// Contains the contractor totals displayed in the overview.
export interface ContractorOverviewData {
  total: number;
  active: number;
  inactive: number;
  activeAssignments: number;
}

// Contains the assignment status breakdown displayed on the dashboard.
export interface AssignmentStatusData {
  active: number;
  startingSoon?: number;
  endingSoon?: number;
  pending?: number;
  onHold?: number;
  completed: number;
  cancelled?: number;
}

// Describes a worker booking shown in the upcoming assignments panel.
export interface UpcomingLabourAssignment {
  id: string;
  labourName: string;
  projectName: string;
  startDate: string;
  endDate: string;
  status: string;
}

// Describes an entry in the dashboard activity feed.
export interface ActivityItem {
  id: string;
  description: string;
  timeAgo: string;
}

// Describes a dashboard item that needs follow-up.
export interface AttentionItem {
  id: string;
  message: string;
  type: 'warning' | 'info' | 'critical';
}

// Collects the data displayed by the organization dashboard.
export interface DashboardData {
  summary: SummaryStats;
  labourAvailability: LabourAvailability;
  projectStatus: ProjectStatusData;
  projectProgress: ProjectProgressItem[];
  contractorOverview: ContractorOverviewData;
  labourAssignments: AssignmentStatusData;
  contractorAssignments: AssignmentStatusData;
  upcomingLabourAssignments: UpcomingLabourAssignment[];
  recentActivity: ActivityItem[];
  attentionRequired: AttentionItem[];
}
