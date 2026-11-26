// Lists the display labels used for project status in the UI.
export type ProjectStatus = 'Planning' | 'Active' | 'Completed' | 'On Hold' | 'Cancelled';

// Describes the metadata shared by project gallery images.
export interface ProjectImageDetails {
  kind?: 'DESIGN' | 'SITE';
  visitedAt?: string | null;
  siteStage?: 'BEFORE_WORK' | 'IN_PROGRESS' | 'COMPLETED' | null;
  areaSqFt?: number | null;
  notes?: string | null;
}

// Describes a project gallery image and its display information.
export interface ProjectImage extends ProjectImageDetails {
  id: string;
  url: string;
  alt?: string;
  isCover?: boolean;
  isPersisted?: boolean;
  file?: File;
}

// Describes a project in the frontend display model.
export interface Project {
  id: string;
  projectCode: string;
  name: string;
  customerId: string;
  customerName: string;
  customerCode?: string;
  customerType?: string;
  organizationName?: string;
  projectCustomerRelationId?: string;
  projectCustomerRelations?: { id: string; customerId: string }[];
  status: ProjectStatus;
  progress: number;
  startDate: string;
  plannedEndDate: string;
  description?: string;
  budget?: number | null;
  areaSqFt?: number | null;
  images?: ProjectImage[];
  imageUrl?: string;
  createdAt: string;
}
