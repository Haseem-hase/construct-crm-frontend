// ==========================================
// Backend-aligned API Entity & Types
// ==========================================
// Lists the status codes returned by the contractor API.
export type ApiContractorStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'INACTIVE' | 'TERMINATED';

// Describes a contractor as returned by the backend.
export interface ApiContractor {
  id: string;
  organizationId: string;
  organization?: { id: string; name: string };
  contractorCode: string;
  fullName: string;
  profileImageUrl?: string | null;
  email?: string | null;
  phone: string;
  alternativePhone?: string | null;
  country: string;
  city: string;
  address?: string | null;
  nationalId?: string | null;
  licenseNumber?: string | null;
  licenseExpiryDate?: string | null;
  status: ApiContractorStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

// Request Types
// Describes the fields sent when creating a contractor.
export interface CreateContractorRequest {
  fullName: string;
  phone: string;
  country: string;
  city: string;
  email?: string;
  alternativePhone?: string;
  address?: string;
  profileImageUrl?: string;
  nationalId?: string;
  licenseNumber?: string;
  licenseExpiryDate?: string;
  status?: ApiContractorStatus;
  notes?: string;
}

// Describes the fields that can be changed on a contractor.
export interface UpdateContractorRequest {
  fullName?: string;
  phone?: string;
  country?: string;
  city?: string;
  email?: string;
  alternativePhone?: string;
  address?: string;
  profileImageUrl?: string;
  nationalId?: string;
  licenseNumber?: string;
  licenseExpiryDate?: string | null;
  status?: ApiContractorStatus;
  notes?: string;
}

// Response Envelopes
// Describes the API response for retrieving contractors.
export interface GetContractorsResponse {
  success: boolean;
  message: string;
  data: {
    contractors: ApiContractor[];
  };
}

// Describes the API response for retrieving a single contractor.
export interface GetContractorResponse {
  success: boolean;
  message: string;
  data: {
    contractor: ApiContractor;
  };
}

// ==========================================
// Legacy UI Types (preserves un-migrated mock screens until Phase 2+)
// ==========================================
// Lists the display statuses used by the older contractor UI.
export type ContractorStatus = 'Active' | 'Inactive';

// Describes a contractor in the older UI and mock data.
export interface Contractor {
  id: string;
  contractorCode: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  alternativePhone?: string;
  country: string;
  city: string;
  address: string;
  profileImage?: string;
  nationalId?: string;
  licenseNumber: string;
  licenseExpiryDate?: string;
  status: ContractorStatus;
  createdAt: string;
}
