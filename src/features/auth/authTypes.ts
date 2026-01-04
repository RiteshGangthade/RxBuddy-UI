export interface User {
  id: number;
  name: string;
  phone: string;
  email?: string;
  role: string;
  permissions: string[];
  tenantId?: number;
  tenantName?: string;
}

export interface LoginRequest {
  phone: string;
  password: string;
  tenantId?: number;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
  tenants?: TenantOption[];
}

export interface TenantOption {
  id: number;
  name: string;
  code: string;
  roleName: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  tenantOptions: TenantOption[];
  requiresTenantSelection: boolean;
}
