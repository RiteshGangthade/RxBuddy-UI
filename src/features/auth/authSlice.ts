import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';
import { storage } from '../../utils/storage';
import type { AuthState, LoginRequest, LoginResponse, User, TenantOption } from './authTypes';

const initialState: AuthState = {
  user: storage.getUser(),
  accessToken: storage.getAccessToken(),
  refreshToken: storage.getRefreshToken(),
  isAuthenticated: !!storage.getAccessToken(),
  loading: false,
  error: null,
  tenantOptions: [],
  requiresTenantSelection: false,
};

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const loginWithTenant = createAsyncThunk(
  'auth/loginWithTenant',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const refreshAccessToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const refreshToken = state.auth.refreshToken;
      if (!refreshToken) {
        return rejectWithValue('No refresh token');
      }
      const response = await authApi.refreshToken(refreshToken);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Token refresh failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.tenantOptions = [];
      state.requiresTenantSelection = false;
      storage.clearAuth();
    },
    clearError: (state) => {
      state.error = null;
    },
    setTenantOptions: (state, action: PayloadAction<TenantOption[]>) => {
      state.tenantOptions = action.payload;
      state.requiresTenantSelection = action.payload.length > 1;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        storage.setUser(state.user);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.loading = false;

        // Check if multiple tenants
        if (action.payload.tenants && action.payload.tenants.length > 1) {
          state.tenantOptions = action.payload.tenants;
          state.requiresTenantSelection = true;
        } else {
          state.user = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.refreshToken = action.payload.refreshToken;
          state.isAuthenticated = true;
          state.requiresTenantSelection = false;

          storage.setAccessToken(action.payload.accessToken);
          storage.setRefreshToken(action.payload.refreshToken);
          storage.setUser(action.payload.user);
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Login with tenant
      .addCase(loginWithTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithTenant.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        state.requiresTenantSelection = false;
        state.tenantOptions = [];

        storage.setAccessToken(action.payload.accessToken);
        storage.setRefreshToken(action.payload.refreshToken);
        storage.setUser(action.payload.user);
      })
      .addCase(loginWithTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Refresh token
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
        storage.setAccessToken(action.payload.accessToken);
      })
      .addCase(refreshAccessToken.rejected, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        storage.clearAuth();
      });
  },
});

export const { logout, clearError, setTenantOptions, updateUser } = authSlice.actions;
export default authSlice.reducer;
