import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { tenantApi } from '../../api/tenantApi';
import type { TenantState, Tenant, CreateTenantRequest, TenantModulesResponse, Plan, Module } from './tenantTypes';
import type { PageResponse } from '../../types';

const initialState: TenantState = {
  tenants: [],
  selectedTenant: null,
  tenantModules: null,
  enabledModules: [],
  plans: [],
  modules: [],
  loading: false,
  error: null,
  pagination: {
    page: 0,
    size: 20,
    totalElements: 0,
    totalPages: 0,
  },
};

export const fetchTenants = createAsyncThunk(
  'tenant/fetchTenants',
  async (params: { page?: number; size?: number } = {}, { rejectWithValue }) => {
    try {
      const response = await tenantApi.getTenants(params);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tenants');
    }
  }
);

export const fetchTenantById = createAsyncThunk(
  'tenant/fetchTenantById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await tenantApi.getTenantById(id);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tenant');
    }
  }
);

export const createTenant = createAsyncThunk(
  'tenant/createTenant',
  async (data: CreateTenantRequest, { rejectWithValue }) => {
    try {
      const response = await tenantApi.createTenant(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create tenant');
    }
  }
);

export const updateTenant = createAsyncThunk(
  'tenant/updateTenant',
  async ({ id, data }: { id: number; data: CreateTenantRequest }, { rejectWithValue }) => {
    try {
      const response = await tenantApi.updateTenant(id, data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update tenant');
    }
  }
);

export const fetchTenantModules = createAsyncThunk(
  'tenant/fetchTenantModules',
  async (tenantId: number, { rejectWithValue }) => {
    try {
      const response = await tenantApi.getTenantModules(tenantId);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tenant modules');
    }
  }
);

export const enableModule = createAsyncThunk(
  'tenant/enableModule',
  async ({ tenantId, moduleId, notes }: { tenantId: number; moduleId: number; notes?: string }, { rejectWithValue }) => {
    try {
      const response = await tenantApi.enableModule(tenantId, moduleId, notes);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to enable module');
    }
  }
);

export const disableModule = createAsyncThunk(
  'tenant/disableModule',
  async ({ tenantId, moduleId, notes }: { tenantId: number; moduleId: number; notes?: string }, { rejectWithValue }) => {
    try {
      const response = await tenantApi.disableModule(tenantId, moduleId, notes);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to disable module');
    }
  }
);

export const fetchPlans = createAsyncThunk(
  'tenant/fetchPlans',
  async (_, { rejectWithValue }) => {
    try {
      const response = await tenantApi.getPlans();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch plans');
    }
  }
);

export const fetchModules = createAsyncThunk(
  'tenant/fetchModules',
  async (_, { rejectWithValue }) => {
    try {
      const response = await tenantApi.getModules();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch modules');
    }
  }
);

const tenantSlice = createSlice({
  name: 'tenant',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedTenant: (state) => {
      state.selectedTenant = null;
      state.tenantModules = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tenants
      .addCase(fetchTenants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTenants.fulfilled, (state, action: PayloadAction<PageResponse<Tenant>>) => {
        state.loading = false;
        state.tenants = action.payload.content;
        state.pagination = {
          page: action.payload.page,
          size: action.payload.size,
          totalElements: action.payload.totalElements,
          totalPages: action.payload.totalPages,
        };
      })
      .addCase(fetchTenants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch tenant by id
      .addCase(fetchTenantById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTenantById.fulfilled, (state, action: PayloadAction<Tenant>) => {
        state.loading = false;
        state.selectedTenant = action.payload;
      })
      .addCase(fetchTenantById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create tenant
      .addCase(createTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTenant.fulfilled, (state, action: PayloadAction<Tenant>) => {
        state.loading = false;
        state.tenants.unshift(action.payload);
      })
      .addCase(createTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update tenant
      .addCase(updateTenant.fulfilled, (state, action: PayloadAction<Tenant>) => {
        state.loading = false;
        const index = state.tenants.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.tenants[index] = action.payload;
        }
        if (state.selectedTenant?.id === action.payload.id) {
          state.selectedTenant = action.payload;
        }
      })

      // Fetch tenant modules
      .addCase(fetchTenantModules.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTenantModules.fulfilled, (state, action: PayloadAction<TenantModulesResponse>) => {
        state.loading = false;
        state.tenantModules = action.payload;
      })
      .addCase(fetchTenantModules.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch plans
      .addCase(fetchPlans.fulfilled, (state, action: PayloadAction<Plan[]>) => {
        state.plans = action.payload;
      })

      // Fetch modules
      .addCase(fetchModules.fulfilled, (state, action: PayloadAction<Module[]>) => {
        state.modules = action.payload;
      });
  },
});

export const { clearError, clearSelectedTenant } = tenantSlice.actions;
export default tenantSlice.reducer;
