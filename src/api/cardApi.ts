import axiosInstance from './axiosInstance';
import type { LoyaltyCard, CreateCardRequest, PointTransaction, CardConfiguration, CategoryPointConfig, CategoryDiscount } from '../features/card/cardTypes';
import type { ApiResponse, PageResponse } from '../types';

export const cardApi = {
  // Card CRUD
  getCards: (params: { page?: number; size?: number; search?: string } = {}) => {
    return axiosInstance.get<ApiResponse<PageResponse<LoyaltyCard>>>('/cards', { params });
  },

  getCardById: (id: number) => {
    return axiosInstance.get<ApiResponse<LoyaltyCard>>(`/cards/${id}`);
  },

  getCardByNumber: (cardNumber: string) => {
    return axiosInstance.get<ApiResponse<LoyaltyCard>>(`/cards/by-number/${cardNumber}`);
  },

  getCardByCustomer: (customerId: number) => {
    return axiosInstance.get<ApiResponse<LoyaltyCard>>(`/cards/by-customer/${customerId}`);
  },

  createCard: (data: CreateCardRequest) => {
    return axiosInstance.post<ApiResponse<LoyaltyCard>>('/cards', data);
  },

  linkReferrer: (cardId: number, referrerCardNumber: string) => {
    return axiosInstance.post<ApiResponse<LoyaltyCard>>(`/cards/${cardId}/link-referrer`, null, {
      params: { referrerCardNumber },
    });
  },

  getReferrals: (cardId: number) => {
    return axiosInstance.get<ApiResponse<LoyaltyCard[]>>(`/cards/${cardId}/referrals`);
  },

  deactivateCard: (cardId: number) => {
    return axiosInstance.delete<ApiResponse<LoyaltyCard>>(`/cards/${cardId}`);
  },

  // Transactions
  getTransactions: (cardId: number, params: { page?: number; size?: number } = {}) => {
    return axiosInstance.get<ApiResponse<PageResponse<PointTransaction>>>(`/cards/${cardId}/transactions`, { params });
  },

  // Configuration
  getConfiguration: () => {
    return axiosInstance.get<ApiResponse<CardConfiguration>>('/card-config');
  },

  updateConfiguration: (data: Partial<CardConfiguration>) => {
    return axiosInstance.put<ApiResponse<CardConfiguration>>('/card-config', data);
  },

  enableCardSystem: () => {
    return axiosInstance.post<ApiResponse<CardConfiguration>>('/card-config/enable');
  },

  disableCardSystem: () => {
    return axiosInstance.post<ApiResponse<CardConfiguration>>('/card-config/disable');
  },

  // Category Point Configs
  getCategoryPointConfigs: () => {
    return axiosInstance.get<ApiResponse<CategoryPointConfig[]>>('/card-config/categories');
  },

  saveCategoryPointConfig: (data: CategoryPointConfig) => {
    return axiosInstance.post<ApiResponse<CategoryPointConfig>>('/card-config/categories', data);
  },

  deleteCategoryPointConfig: (id: number) => {
    return axiosInstance.delete<ApiResponse<void>>(`/card-config/categories/${id}`);
  },

  // Category Discounts
  getCategoryDiscounts: () => {
    return axiosInstance.get<ApiResponse<CategoryDiscount[]>>('/card-config/discounts');
  },

  saveCategoryDiscount: (data: CategoryDiscount) => {
    return axiosInstance.post<ApiResponse<CategoryDiscount>>('/card-config/discounts', data);
  },

  deleteCategoryDiscount: (id: number) => {
    return axiosInstance.delete<ApiResponse<void>>(`/card-config/discounts/${id}`);
  },
};
