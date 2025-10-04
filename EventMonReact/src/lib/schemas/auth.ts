
/**
 * @fileoverview This file defines the Zod schemas for authentication.
 * @version 1.0.0
 * @license MIT
 */

import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});
