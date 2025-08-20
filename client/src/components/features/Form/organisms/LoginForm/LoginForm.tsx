'use client';
import Button from '@/components/ui/atoms/Button';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import { LoginFormData, loginSchema } from '@/lib/validations/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from '../../molecules';
import styles from './LoginForm.module.css';

interface LoginFormProps {
  onSubmit?: (data: LoginFormData) => Promise<void> | void;
  className?: string;
}

export default function LoginForm({ onSubmit, className }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'
  });

  const { isLoading, error, handleSubmit: submitHandler } = useFormSubmit({
    onSubmit: async (data: LoginFormData) => {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Имитация API запроса
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('Login data:', data);
      }
      reset();
    }
  });

  return (
    <form 
      onSubmit={handleSubmit(submitHandler)} 
      className={`${styles.loginForm} ${className || ''} framePrimary`}
    >
      <FormField
        id="login"
        label="Логин"
        placeholder="Введите свой логин"
        error={errors.login?.message}
        {...register('login')}
      />
      
      <FormField
        id="email"
        type="email"
        label="Email"
        placeholder="Введите свой E-mail"
        error={errors.email?.message}
        {...register('email')}
      />
      
      {error && (
        <div className={styles.formError}>
          {error}
        </div>
      )}
      
      <Button 
        text="Войти" 
        loading={isLoading} 
        type="submit"
      />
    </form>
  );
}