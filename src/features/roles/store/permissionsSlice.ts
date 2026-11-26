import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Permission } from '../types/roles.types';
import { permissionsApi } from '../api/permissions.api';

// Defines the permissions data and request state kept in Redux.
export interface PermissionsState {
  permissions: Permission[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// Sets the default data, request status, and errors for the slice.
const initialState: PermissionsState = {
  permissions: [],
  status: 'idle',
  error: null,
};

// Loads the list of permissions.
export const fetchPermissions = createAsyncThunk(
  'permissions/fetchPermissions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await permissionsApi.getPermissions();
      return response.data.permissions;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to load permissions');
    }
  }
);

// Defines the permissions state updates and request lifecycle handlers.
const permissionsSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissions.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.permissions = action.payload;
      })
      .addCase(fetchPermissions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || action.error.message || 'Failed to fetch permissions';
      });
  },
});

// Reads the permissions from Redux.
export const selectPermissions = (state: { permissions: PermissionsState }) => state.permissions.permissions;
// Reads the request status for permissions from Redux.
export const selectPermissionsStatus = (state: { permissions: PermissionsState }) => state.permissions.status;
// Reads the error message for permissions from Redux.
export const selectPermissionsError = (state: { permissions: PermissionsState }) => state.permissions.error;

export default permissionsSlice.reducer;
