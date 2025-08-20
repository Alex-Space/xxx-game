'use client';
import Button from '@/components/ui/atoms/Button';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import { ProfileFormData, profileSchema } from '@/lib/validations/profileSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from '../../molecules';
import styles from './ProfileForm.module.css';

interface ProfileFormProps {
  onSubmit?: (data: ProfileFormData) => Promise<void> | void;
  className?: string;
}

export default function ProfileForm({ onSubmit, className }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    mode: 'onChange'
  });

  const { isLoading, error, handleSubmit: submitHandler } = useFormSubmit({
    onSubmit: async (data: ProfileFormData) => {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Имитация API запроса
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('Profile data:', data);
      }
      reset();
    }
  });

  return (
    <form 
      onSubmit={handleSubmit(submitHandler)} 
      className={`${styles.profileForm} ${className || ''} framePrimary`}
    >
      <FormField
        id="name"
        label="Имя"
        placeholder="Введите свое имя"
        error={errors.name?.message}
        {...register('name')}
      />
      
      <FormField
        id="email"
        type="email"
        label="Email"
        placeholder="Введите свой E-mail"
        error={errors.email?.message}
        {...register('email')}
      />
      
      <FormField
        id="password"
        type="password"
        label="Пароль"
        placeholder="Введите свой пароль"
        error={errors.password?.message}
        {...register('password')}
      />
      
      <FormField
        id="confirmPassword"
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
        text="Сохранить" 
        loading={isLoading} 
        type="submit"
      />
    </form>
  );
}