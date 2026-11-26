import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { projectsApi, ApiProject, ProjectPayload } from '../api/projects.api';

// Defines the idle, loading, success, and failure states for requests.
type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
// Defines the projects data and request state kept in Redux.
interface ProjectsState {
  selectedProject: ApiProject | null;
  currentDetailId: string | null;
  detailStatus: RequestStatus;
  updateStatus: RequestStatus;
  createStatus: RequestStatus;
  detailError: string | null;
  createError: string | null;
  updateError: string | null;
}

// Sets the default data, request status, and errors for the slice.
const initialState: ProjectsState = { selectedProject: null, currentDetailId: null, detailStatus: 'idle', updateStatus: 'idle', createStatus: 'idle', detailError: null, createError: null, updateError: null };
// Reads the API error or first validation message, with a fallback.
const messageFrom = (error: any, fallback: string) => error?.response?.data?.message || error?.response?.data?.errors?.[0]?.message || fallback;

// Loads one project by ID.
export const fetchProjectById = createAsyncThunk<ApiProject, string, { rejectValue: string }>(
  'projects/fetchById', async (id, { rejectWithValue }) => {
    try { return await projectsApi.get(id); }
    catch (error) { return rejectWithValue(messageFrom(error, 'Failed to load project details.')); }
  }
);

// Submits changes to an existing project.
export const updateProject = createAsyncThunk<ApiProject, { id: string; payload: Partial<ProjectPayload> }, { rejectValue: string }>(
  'projects/update', async ({ id, payload }, { rejectWithValue }) => {
    try { return await projectsApi.update(id, payload); }
    catch (error) { return rejectWithValue(messageFrom(error, 'Failed to update project.')); }
  }
);

// Submits a new project.
export const createProject = createAsyncThunk<ApiProject, ProjectPayload, { rejectValue: string }>(
  'projects/create', async (payload, { rejectWithValue }) => {
    try { return await projectsApi.create(payload); }
    catch (error) { return rejectWithValue(messageFrom(error, 'Failed to create project.')); }
  }
);

// Defines the projects state updates and request lifecycle handlers.
const projectsSlice = createSlice({
  name: 'projects', initialState, reducers: {
    // Clears the selected project, detail tracking, and update feedback.
    clearSelectedProject(state) { state.selectedProject = null; state.currentDetailId = null; state.detailStatus = 'idle'; state.detailError = null; state.updateStatus = 'idle'; state.updateError = null; },
    // Resets the status and error for the project update form.
    resetProjectUpdate(state) { state.updateStatus = 'idle'; state.updateError = null; },
  }, extraReducers(builder) {
    builder
      .addCase(fetchProjectById.pending, (state, action) => { state.currentDetailId = action.meta.arg; state.selectedProject = null; state.detailStatus = 'loading'; state.detailError = null; })
      .addCase(fetchProjectById.fulfilled, (state, action) => { if (state.currentDetailId === action.meta.arg) { state.selectedProject = action.payload; state.detailStatus = 'succeeded'; } })
      .addCase(fetchProjectById.rejected, (state, action) => { if (state.currentDetailId === action.meta.arg) { state.detailStatus = 'failed'; state.detailError = action.payload || action.error.message || 'Failed to load project details.'; } })
      .addCase(updateProject.pending, (state) => { state.updateStatus = 'loading'; state.updateError = null; })
      .addCase(updateProject.fulfilled, (state, action) => { state.updateStatus = 'succeeded'; if (state.selectedProject?.id === action.payload.id) state.selectedProject = { ...state.selectedProject, ...action.payload }; })
      .addCase(updateProject.rejected, (state, action) => { state.updateStatus = 'failed'; state.updateError = action.payload || action.error.message || 'Failed to update project.'; });
    builder
      .addCase(createProject.pending, (state) => { state.createStatus = 'loading'; state.createError = null; })
      .addCase(createProject.fulfilled, (state) => { state.createStatus = 'succeeded'; })
      .addCase(createProject.rejected, (state, action) => { state.createStatus = 'failed'; state.createError = action.payload || action.error.message || 'Failed to create project.'; });
  },
});

export const { clearSelectedProject, resetProjectUpdate } = projectsSlice.actions;
// Reads the selected project from Redux.
export const selectSelectedProject = (state: { projects: ProjectsState }) => state.projects.selectedProject;
// Reads the request status for project detail from Redux.
export const selectProjectDetailStatus = (state: { projects: ProjectsState }) => state.projects.detailStatus;
// Reads the error message for project detail from Redux.
export const selectProjectDetailError = (state: { projects: ProjectsState }) => state.projects.detailError;
// Reads the request status for project update from Redux.
export const selectProjectUpdateStatus = (state: { projects: ProjectsState }) => state.projects.updateStatus;
// Reads the error message for project update from Redux.
export const selectProjectUpdateError = (state: { projects: ProjectsState }) => state.projects.updateError;
// Reads the request status for project create from Redux.
export const selectProjectCreateStatus = (state: { projects: ProjectsState }) => state.projects.createStatus;
// Reads the error message for project create from Redux.
export const selectProjectCreateError = (state: { projects: ProjectsState }) => state.projects.createError;
export default projectsSlice.reducer;
