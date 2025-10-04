
/**
 * @fileoverview This hook provides authentication-related functions.
 * @version 1.0.0
 * @license MIT
 */

import { useAuthStore } from '../state/store';

export const useAuth = () => {
  const { login, logout, token, user } = useAuthStore();

  return {
    login,
    logout,
    token,
    user,
    isAuthenticated: !!token,
  };
};
