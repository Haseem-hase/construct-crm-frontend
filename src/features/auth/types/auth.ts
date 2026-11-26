// Describes the request body sent for login.
export interface LoginRequest {
  email: string;
  password: string;
}

// Describes the basic user profile returned at sign-in.
export interface LoginUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

// Contains the user and tokens returned after sign-in.
export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  user: LoginUser;
}

// Describes the API response for login.
export interface LoginResponse {
  success: boolean;
  message?: string;
  data: LoginResponseData;
}

// Groups the signed-in user and tokens for frontend auth code.
export interface LoginResult {
  user: MeUser;
  message: string;
  activateSession: () => void;
}

// Carries the refresh token used to request a new token pair.
export interface RefreshRequest {
  refreshToken: string;
}

// Contains the new access and refresh tokens.
export interface RefreshResponseData {
  accessToken: string;
  refreshToken: string;
}

// Describes the API response for refresh.
export interface RefreshResponse {
  success: boolean;
  message: string;
  data: RefreshResponseData;
}

// Carries the refresh token for the session being ended.
export interface LogoutRequest {
  refreshToken: string;
}

// Describes the API response for logout.
export interface LogoutResponse {
  success: boolean;
  message: string;
}

// Describes the underlying role attached to the signed-in user.
export interface OrganizationRoleDetails {
  id: string;
  name: string;
}

// Describes the organization role assigned to the signed-in user.
export interface OrganizationRole {
  id: string;
  role: OrganizationRoleDetails;
}

// Describes the current user profile with organization and role details.
export interface MeUser {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  organizationId: string | null;
  systemRole: 'SUPER_ADMIN' | null;
  organizationRole: OrganizationRole | null;
}

// Wraps the current user profile inside the response data.
export interface MeResponseData {
  user: MeUser;
}

// Describes the API response for the signed-in user.
export interface MeResponse {
  success: boolean;
  message?: string;
  data: MeResponseData;
}
