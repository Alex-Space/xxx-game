'use client';
import Button from '@/components/ui/atoms/Button';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import { RegisterFormData, registerSchema } from '@/lib/validations/registerSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from '../../molecules';
import styles from './RegisterForm.module.css';

interface RegisterFormProps {
  onSubmit?: (data: RegisterFormData) => Promise<void> | void;
  className?: string;
}

export default function RegisterForm({ onSubmit, className }: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange'
  });

  const { isLoading, error, handleSubmit: submitHandler } = useFormSubmit({
    onSubmit: async (data: RegisterFormData) => {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Имитация API запроса
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('Register data:', data);
      }
      reset();
    }
  });

  return (
    <form 
      onSubmit={handleSubmit(submitHandler)} 
      className={`${styles.registerForm} ${className || ''} framePrimary`}
    >
      <FormField
        id="register-login"
        label="Логин"
        placeholder="Введите свой логин"
        error={errors.login?.message}
        {...register('login')}
      />
      
      <FormField
        id="register-email"
        type="email"
        label="Email"
        placeholder="Введите свой E-mail"
        error={errors.email?.message}
        {...register('email')}
      />
      
      <FormField
        id="register-password"
        type="password"
        label="Пароль"
        placeholder="Введите свой пароль"
        error={errors.password?.message}
        {...register('password')}
      />
      
      <FormField
        id="confirm-password"
        type="password"
        label="Подтвердить пароль"
        placeholder="Подтвердить пароль"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      
      {error && (
        <div className={styles.formError}>
          {error}
        </div>
      )}
      
      <Button 
        text="Зарегистрироваться" 
        loading={isLoading} 
        type="submit"
      />
    </form>
  );
}