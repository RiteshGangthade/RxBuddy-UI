import type { User } from '../features/auth/authTypes';

const KEYS = {
  ACCESS_TOKEN: 'rxbuddy_access_token',
  REFRESH_TOKEN: 'rxbuddy_refresh_token',
  USER: 'rxbuddy_user',
};

export const storage = {
  getAccessToken: (): string | null => {
    return localStorage.getItem(KEYS.ACCESS_TOKEN);
  },

  setAccessToken: (token: string): void => {
    localStorage.setItem(KEYS.ACCESS_TOKEN, token);
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem(KEYS.REFRESH_TOKEN);
  },

  setRefreshToken: (token: string): void => {
    localStorage.setItem(KEYS.REFRESH_TOKEN, token);
  },

  getUser: (): User | null => {
    const user = localStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  setUser: (user: User): void => {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  clearAuth: (): void => {
    localStorage.removeItem(KEYS.ACCESS_TOKEN);
    localStorage.removeItem(KEYS.REFRESH_TOKEN);
    localStorage.removeItem(KEYS.USER);
  },

  clear: (): void => {
    localStorage.clear();
  },
};
