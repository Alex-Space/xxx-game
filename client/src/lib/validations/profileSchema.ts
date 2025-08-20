import { z } from 'zod';
import { commonValidators, withPasswordConfirmation } from './common';

const baseProfileSchema = z.object({
  name: commonValidators.name,
  email: commonValidators.email,
  password: commonValidators.password,
});

export const profileSchema = withPasswordConfirmation(baseProfileSchema);

export type ProfileFormData = z.infer<typeof profileSchema>;