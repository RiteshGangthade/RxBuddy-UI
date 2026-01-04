export interface Tenant {
  id: number;
  name: string;
  code: string;
  businessName?: string;
  gstNumber?: string;
  drugLicenseNumber?: string;
  panNumber?: string;
  phone: string;
  email?: string;
  addressLine?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country: string;
  currency: string;
  timezone: string;
  dateFormat: string;
  logoPath?: string;
  isActive: boolean;
  activatedAt?: string;
  createdAt: string;
  planName?: string;
  planCode?: string;
  subscriptionStatus?: string;
}

export interface CreateTenantRequest {
  name: string;
  businessName?: string;
  phone: string;
  email?: string;
  gstNumber?: string;
  drugLicenseNumber?: string;
  panNumber?: string;
  addressLine?: string;
  city?: string;
  state?: string;
  pincode?: string;
  planCode?: string;
}

export interface TenantModule {
  code: string;
  name: string;
  description?: string;
  icon?: string;
  isCore: boolean;
  isEnabled: boolean;
  source: 'CORE' | 'PLAN' | 'OVERRIDE';
  enabledAt?: string;
  enabledBy?: string;
  disabledAt?: string;
  disabledBy?: string;
  notes?: string;
}

export interface TenantModulesResponse {
  tenantId: number;
  tenantName: string;
  planName: string;
  planCode?: string;
  modules: TenantModule[];
}

export interface Plan {
  id: number;
  name: string;
  code: string;
  description?: string;
  monthlyPrice: number;
  yearlyPrice: number;
  maxUsers: number;
  maxProducts: number;
  maxCustomers: number;
  isActive: boolean;
  displayOrder: number;
  moduleCodes: string[];
}

export interface Module {
  id: number;
  code: string;
  name: string;
  description?: string;
  isCore: boolean;
  displayOrder: number;
  icon?: string;
}

export interface TenantState {
  tenants: Tenant[];
  selectedTenant: Tenant | null;
  tenantModules: TenantModulesResponse | null;
  enabledModules: Module[];
  plans: Plan[];
  modules: Module[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}
