import axiosInstance from './axiosInstance';
import type { LoginRequest, LoginResponse } from '../features/auth/authTypes';
import type { ApiResponse } from '../types';

export const authApi = {
  login: (data: LoginRequest) => {
    return axiosInstance.post<ApiResponse<LoginResponse>>('/auth/login', data);
  },

  refreshToken: (refreshToken: string) => {
    return axiosInstance.post<ApiResponse<{ accessToken: string }>>('/auth/refresh', {
      refreshToken,
    });
  },

  logout: () => {
    return axiosInstance.post('/auth/logout');
  },

  changePassword: (data: { currentPassword: string; newPassword: string }) => {
    return axiosInstance.post('/auth/change-password', data);
  },
};
