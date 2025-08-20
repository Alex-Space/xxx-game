import { z } from 'zod';

// Общие валидаторы для переиспользования
export const commonValidators = {
  email: z.string()
    .email('Некорректный email адрес')
    .min(1, 'Email обязателен'),
    
  password: z.string()
    .min(8, 'Пароль должен содержать минимум 8 символов')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Пароль должен содержать строчные, заглавные буквы и цифры'),
    
  login: z.string()
    .min(3, 'Логин должен содержать минимум 3 символа')
    .max(20, 'Логин не должен превышать 20 символов'),
    
  name: z.string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя не должно превышать 50 символов'),
    
  confirmPassword: z.string()
};

// Функция для создания схемы с подтверждением пароля
export const withPasswordConfirmation = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) => {
  return schema.extend({
    confirmPassword: commonValidators.confirmPassword
  }).refine((data: any) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });
};