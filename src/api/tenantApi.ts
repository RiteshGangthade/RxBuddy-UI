import axiosInstance from './axiosInstance';
import type { Tenant, CreateTenantRequest, TenantModulesResponse, Plan, Module, TenantModule } from '../features/tenant/tenantTypes';
import type { ApiResponse, PageResponse } from '../types';

export const tenantApi = {
  // Tenant CRUD
  getTenants: (params: { page?: number; size?: number } = {}) => {
    return axiosInstance.get<ApiResponse<PageResponse<Tenant>>>('/admin/tenants', { params });
  },

  getTenantById: (id: number) => {
    return axiosInstance.get<ApiResponse<Tenant>>(`/admin/tenants/${id}`);
  },

  getTenantByCode: (code: string) => {
    return axiosInstance.get<ApiResponse<Tenant>>(`/admin/tenants/code/${code}`);
  },

  createTenant: (data: CreateTenantRequest) => {
    return axiosInstance.post<ApiResponse<Tenant>>('/admin/tenants', data);
  },

  updateTenant: (id: number, data: CreateTenantRequest) => {
    return axiosInstance.put<ApiResponse<Tenant>>(`/admin/tenants/${id}`, data);
  },

  activateTenant: (id: number) => {
    return axiosInstance.post<ApiResponse<void>>(`/admin/tenants/${id}/activate`);
  },

  deactivateTenant: (id: number) => {
    return axiosInstance.post<ApiResponse<void>>(`/admin/tenants/${id}/deactivate`);
  },

  // Module management
  getTenantModules: (tenantId: number) => {
    return axiosInstance.get<ApiResponse<TenantModulesResponse>>(`/admin/tenants/${tenantId}/modules`);
  },

  enableModule: (tenantId: number, moduleId: number, notes?: string) => {
    return axiosInstance.post<ApiResponse<TenantModule>>(`/admin/tenants/${tenantId}/modules/${moduleId}/enable`, { notes });
  },

  disableModule: (tenantId: number, moduleId: number, notes?: string) => {
    return axiosInstance.post<ApiResponse<TenantModule>>(`/admin/tenants/${tenantId}/modules/${moduleId}/disable`, { notes });
  },

  // Plans
  getPlans: () => {
    return axiosInstance.get<ApiResponse<Plan[]>>('/admin/plans');
  },

  getPlanById: (id: number) => {
    return axiosInstance.get<ApiResponse<Plan>>(`/admin/plans/${id}`);
  },

  getPlanModules: (planId: number) => {
    return axiosInstance.get<ApiResponse<string[]>>(`/admin/plans/${planId}/modules`);
  },

  updatePlanModules: (planId: number, moduleIds: number[]) => {
    return axiosInstance.put<ApiResponse<void>>(`/admin/plans/${planId}/modules`, moduleIds);
  },

  // Modules
  getModules: () => {
    return axiosInstance.get<ApiResponse<Module[]>>('/admin/modules');
  },

  // Tenant's own modules (non-admin)
  getEnabledModules: () => {
    return axiosInstance.get<ApiResponse<Module[]>>('/modules');
  },

  isModuleEnabled: (code: string) => {
    return axiosInstance.get<ApiResponse<boolean>>(`/modules/${code}/enabled`);
  },
};
