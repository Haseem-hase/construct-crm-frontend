/**
 * This module creates the Redux Toolkit store and registers the reducers
 * for permissions, roles, customers, contractors, projects, and
 * organizations. The reducer keys define where each feature's state lives.
 * StoreProvider shares this instance with the app.
 *
 * RootState is inferred from store.getState, and AppDispatch is inferred
 * from store.dispatch. The typed Redux hooks use these exports so their
 * types follow changes to the configured reducers and middleware.
 */
import { configureStore } from '@reduxjs/toolkit';
import permissionsReducer from '../features/roles/store/permissionsSlice';
import rolesReducer from '../features/roles/store/rolesSlice';
import customersReducer from '../features/customers/store/customersSlice';
import contractorsReducer from '../features/contractors/store/contractorsSlice';
import projectsReducer from '../features/projects/store/projectsSlice';
import organizationsReducer from '../features/super-admin/store/organizationsSlice';

export const store = configureStore({
  reducer: {
    permissions: permissionsReducer,
    roles: rolesReducer,
    customers: customersReducer,
    contractors: contractorsReducer,
    projects: projectsReducer,
    organizations: organizationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
