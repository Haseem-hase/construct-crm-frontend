import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { organizationsApi } from '../api/organizations.api';
import { Organization, OrganizationListQuery, OrganizationPagination } from '../types/organizations.types';

// Defines the idle, loading, success, and failure states for requests.
type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

// Defines the organizations data and request state kept in Redux.
interface OrganizationsState {
  organizations: Organization[];
  pagination: OrganizationPagination | null;
  listStatus: RequestStatus;
  listError: string | null;
  activeListRequestId: string | null;
  createStatus: RequestStatus;
  createError: string | null;
}

// Sets the default data, request status, and errors for the slice.
const initialState: OrganizationsState = {
  organizations: [],
  pagination: null,
  listStatus: 'idle',
  listError: null,
  activeListRequestId: null,
  createStatus: 'idle',
  createError: null,
};

// Reads the API error message or returns a fallback for the UI.
function getErrorMessage(error: unknown, fallback: string): string {
  const responseData = (error as { response?: { data?: { message?: string; errors?: Array<{ message?: string }> } } })?.response?.data;
  return responseData?.message || responseData?.errors?.find((item) => item.message)?.message || fallback;
}

// Loads a page of organizations using the requested filters.
export const fetchOrganizations = createAsyncThunk<
  Awaited<ReturnType<typeof organizationsApi.list>>,
  OrganizationListQuery,
  { rejectValue: string }
>('organizations/fetch', async (query, { rejectWithValue }) => {
  try {
    return await organizationsApi.list(query);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Unable to load organizations.'));
  }
});

// Defines the organizations state updates and request lifecycle handlers.
const organizationsSlice = createSlice({
  name: 'organizations',
  initialState,
  reducers: {
    // Marks organization creation as loading and clears the previous error.
    organizationCreateStarted(state) {
      state.createStatus = 'loading';
      state.createError = null;
    },
    // Records successful organization creation.
    organizationCreateSucceeded(state) {
      state.createStatus = 'succeeded';
      state.createError = null;
    },
    // Records the API error from organization creation.
    organizationCreateFailed(state, action: PayloadAction<string>) {
      state.createStatus = 'failed';
      state.createError = action.payload;
    },
    // Resets organization creation status and error.
    resetOrganizationCreate(state) {
      state.createStatus = 'idle';
      state.createError = null;
    },
  },
  // Handles the loading, success, and failure stages emitted by the async thunks.
  extraReducers(builder) {
    builder
      .addCase(fetchOrganizations.pending, (state, action) => {
        state.activeListRequestId = action.meta.requestId;
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchOrganizations.fulfilled, (state, action) => {
        if (state.activeListRequestId !== action.meta.requestId) return;
        state.organizations = action.payload.organizations;
        state.pagination = action.payload.pagination;
        state.listStatus = 'succeeded';
        state.activeListRequestId = null;
      })
      .addCase(fetchOrganizations.rejected, (state, action) => {
        if (state.activeListRequestId !== action.meta.requestId) return;
        state.listStatus = action.meta.aborted ? 'idle' : 'failed';
        state.listError = action.meta.aborted ? null : action.payload || action.error.message || 'Unable to load organizations.';
        state.activeListRequestId = null;
      });
  },
});

export const {
  organizationCreateStarted,
  organizationCreateSucceeded,
  organizationCreateFailed,
  resetOrganizationCreate,
} = organizationsSlice.actions;
// Reads the organizations from Redux.
export const selectOrganizations = (state: { organizations: OrganizationsState }) => state.organizations.organizations;
// Reads the organizations pagination from Redux.
export const selectOrganizationsPagination = (state: { organizations: OrganizationsState }) => state.organizations.pagination;
// Reads the request status for organizations list from Redux.
export const selectOrganizationsListStatus = (state: { organizations: OrganizationsState }) => state.organizations.listStatus;
// Reads the error message for organizations list from Redux.
export const selectOrganizationsListError = (state: { organizations: OrganizationsState }) => state.organizations.listError;
// Reads the request status for organization create from Redux.
export const selectOrganizationCreateStatus = (state: { organizations: OrganizationsState }) => state.organizations.createStatus;
// Reads the error message for organization create from Redux.
export const selectOrganizationCreateError = (state: { organizations: OrganizationsState }) => state.organizations.createError;

export default organizationsSlice.reducer;
