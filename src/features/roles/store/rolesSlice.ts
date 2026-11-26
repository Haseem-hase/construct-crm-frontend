import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { OrganizationRole, CreateRoleRequest, UpdateRoleRequest } from '../types/roles.types';
import { rolesApi } from '../api/roles.api';

// Defines the roles data and request state kept in Redux.
export interface RolesState {
  roles: OrganizationRole[];
  selectedRole: OrganizationRole | null;
  listStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  detailStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  updateStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  listError: string | null;
  detailError: string | null;
  createError: string | null;
  updateError: string | null;
  deleteError: string | null;
}

// Sets the default data, request status, and errors for the slice.
const initialState: RolesState = {
  roles: [],
  selectedRole: null,
  listStatus: 'idle',
  detailStatus: 'idle',
  createStatus: 'idle',
  updateStatus: 'idle',
  deleteStatus: 'idle',
  listError: null,
  detailError: null,
  createError: null,
  updateError: null,
  deleteError: null,
};

// Loads the list of roles.
export const fetchRoles = createAsyncThunk(
  'roles/fetchRoles',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rolesApi.getRoles();
      return response.data.roles;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to load roles');
    }
  }
);

// Loads one role by ID.
export const fetchRoleById = createAsyncThunk(
  'roles/fetchRoleById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await rolesApi.getRole(id);
      return response.data.role;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to load role details');
    }
  }
);

// Submits a new role.
export const createRole = createAsyncThunk(
  'roles/createRole',
  async (payload: CreateRoleRequest, { rejectWithValue, dispatch }) => {
    try {
      const response = await rolesApi.createRole(payload);
      // Dispatch fetchRoles to refresh the list since a new role was added
      dispatch(fetchRoles());
      return response.data.role;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to create role');
    }
  }
);

// Submits changes to an existing role.
export const updateRole = createAsyncThunk(
  'roles/updateRole',
  async ({ id, payload }: { id: string; payload: UpdateRoleRequest }, { rejectWithValue, dispatch }) => {
    try {
      const response = await rolesApi.updateRole(id, payload);
      // Refetch the role details and the roles list to ensure relations like permissions are populated
      dispatch(fetchRoleById(id));
      dispatch(fetchRoles());
      return response.data.role;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to update role');
    }
  }
);

// Requests removal of an existing role.
export const deleteRole = createAsyncThunk(
  'roles/deleteRole',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await rolesApi.deleteRole(id);
      return { id, ...response };
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || 'Failed to delete role');
    }
  }
);

// Defines the roles state updates and request lifecycle handlers.
const rolesSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    // Clears the selected role and its detail request state.
    clearSelectedRole: (state) => {
      state.selectedRole = null;
      state.detailStatus = 'idle';
      state.detailError = null;
    },
    // Resets creation status and error so the form can start fresh.
    resetCreateState: (state) => {
      state.createStatus = 'idle';
      state.createError = null;
    },
    // Resets update status and error so the form can start fresh.
    resetUpdateState: (state) => {
      state.updateStatus = 'idle';
      state.updateError = null;
    },
    // Clears the status and error from the last delete request.
    resetDeleteState: (state) => {
      state.deleteStatus = 'idle';
      state.deleteError = null;
    }
  },
  extraReducers: (builder) => {
    // List Reducers
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.roles = action.payload;
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = (action.payload as string) || action.error.message || 'Failed to fetch roles';
      });

    // Detail Reducers
    builder
      .addCase(fetchRoleById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchRoleById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedRole = action.payload;
      })
      .addCase(fetchRoleById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = (action.payload as string) || action.error.message || 'Failed to fetch role details';
      });

    // Create Reducers
    builder
      .addCase(createRole.pending, (state) => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(createRole.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        // We rely on fetchRoles being dispatched by the thunk to update the roles list
      })
      .addCase(createRole.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = (action.payload as string) || action.error.message || 'Failed to create role';
      });

    // Update Reducers
    builder
      .addCase(updateRole.pending, (state) => {
        state.updateStatus = 'loading';
        state.updateError = null;
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded';
        // We rely on fetchRoleById and fetchRoles being dispatched by the thunk to update the state
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.updateStatus = 'failed';
        state.updateError = (action.payload as string) || action.error.message || 'Failed to update role';
      });

    // Delete Reducers
    builder
      .addCase(deleteRole.pending, (state) => {
        state.deleteStatus = 'loading';
        state.deleteError = null;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        state.roles = state.roles.filter(role => role.id !== action.payload.id);
        if (state.selectedRole?.id === action.payload.id) {
          state.selectedRole = null;
          state.detailStatus = 'idle';
        }
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.deleteError = (action.payload as string) || action.error.message || 'Failed to delete role';
      });
  },
});

export const { clearSelectedRole, resetCreateState, resetUpdateState, resetDeleteState } = rolesSlice.actions;

// Selectors
// Reads the roles from Redux.
export const selectRoles = (state: { roles: RolesState }) => state.roles.roles;
// Reads the selected role from Redux.
export const selectSelectedRole = (state: { roles: RolesState }) => state.roles.selectedRole;
// Reads the request status for roles list from Redux.
export const selectRolesListStatus = (state: { roles: RolesState }) => state.roles.listStatus;
// Reads the request status for loading a role from Redux.
export const selectRolesDetailStatus = (state: { roles: RolesState }) => state.roles.detailStatus;
// Reads the error message for roles list from Redux.
export const selectRolesListError = (state: { roles: RolesState }) => state.roles.listError;
// Reads the error message for loading a role from Redux.
export const selectRolesDetailError = (state: { roles: RolesState }) => state.roles.detailError;
// Reads the request status for creating a role from Redux.
export const selectCreateRoleStatus = (state: { roles: RolesState }) => state.roles.createStatus;
// Reads the error message for creating a role from Redux.
export const selectCreateRoleError = (state: { roles: RolesState }) => state.roles.createError;
// Reads the request status for updating a role from Redux.
export const selectUpdateRoleStatus = (state: { roles: RolesState }) => state.roles.updateStatus;
// Reads the error message for updating a role from Redux.
export const selectUpdateRoleError = (state: { roles: RolesState }) => state.roles.updateError;
// Reads the request status for deleting a role from Redux.
export const selectDeleteRoleStatus = (state: { roles: RolesState }) => state.roles.deleteStatus;
// Reads the error message for deleting a role from Redux.
export const selectDeleteRoleError = (state: { roles: RolesState }) => state.roles.deleteError;

export default rolesSlice.reducer;
