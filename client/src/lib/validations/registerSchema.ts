import { z } from 'zod';
import { commonValidators, withPasswordConfirmation } from './common';

const baseRegisterSchema = z.object({
  login: commonValidators.login,
  email: commonValidators.email,
  password: commonValidators.password,
});

export const registerSchema = withPasswordConfirmation(baseRegisterSchema);

export type RegisterFormData = z.infer<typeof registerSchema>;