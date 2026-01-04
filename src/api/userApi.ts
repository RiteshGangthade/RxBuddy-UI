import axiosInstance from './axiosInstance';
import type { UserWithTenant, CreateUserRequest, Role, Permission } from '../features/user/userTypes';
import type { ApiResponse, PageResponse } from '../types';

export const userApi = {
  // User CRUD
  getUsers: (params: { page?: number; size?: number } = {}) => {
    return axiosInstance.get<ApiResponse<PageResponse<UserWithTenant>>>('/users', { params });
  },

  getUserById: (id: number) => {
    return axiosInstance.get<ApiResponse<UserWithTenant>>(`/users/${id}`);
  },

  createUser: (data: CreateUserRequest) => {
    return axiosInstance.post<ApiResponse<UserWithTenant>>('/users', data);
  },

  updateUser: (id: number, data: Partial<CreateUserRequest>) => {
    return axiosInstance.put<ApiResponse<UserWithTenant>>(`/users/${id}`, data);
  },

  activateUser: (id: number) => {
    return axiosInstance.post<ApiResponse<void>>(`/users/${id}/activate`);
  },

  deactivateUser: (id: number) => {
    return axiosInstance.post<ApiResponse<void>>(`/users/${id}/deactivate`);
  },

  // Roles
  getRoles: () => {
    return axiosInstance.get<ApiResponse<Role[]>>('/roles');
  },

  getRoleById: (id: number) => {
    return axiosInstance.get<ApiResponse<Role>>(`/roles/${id}`);
  },

  // Permissions
  getPermissions: () => {
    return axiosInstance.get<ApiResponse<Permission[]>>('/permissions');
  },

  getRolePermissions: (roleId: number) => {
    return axiosInstance.get<ApiResponse<Permission[]>>(`/roles/${roleId}/permissions`);
  },
};
