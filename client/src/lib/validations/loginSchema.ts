import { z } from 'zod';
import { commonValidators } from './common';

export const loginSchema = z.object({
  login: commonValidators.login,
  email: commonValidators.email,
});

export type LoginFormData = z.infer<typeof loginSchema>;