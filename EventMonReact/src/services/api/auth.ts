
/**
 * @fileoverview This file contains the authentication service.
 * @version 1.0.0
 * @license MIT
 */

import http from './http';
import { useAuthStore } from '../../lib/state/store';
import { loginSchema } from '../../lib/schemas/auth';
import { z } from 'zod';

type LoginInput = z.infer<typeof loginSchema>;

export const authService = {
  login: async (data: LoginInput) => {
    const response = await http.post('/api/auth/login', data);
    const { token, user } = response.data;
    useAuthStore.getState().login(token, user);
    return response.data;
  },

  logout: () => {
    useAuthStore.getState().logout();
  },
};
