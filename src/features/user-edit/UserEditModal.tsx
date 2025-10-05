import { useState } from 'react';
import { useForm } from '@mantine/form';
import { Modal } from '../../shared/ui/modal/Modal';
import { Button } from '../../shared/ui';
import { TextInput } from '../../shared/ui';
import { useUpdateUser } from '../../entities/user/model';
import { VALIDATION } from '../../shared/config';
import type { User } from '../../entities/user/types';
import styles from './UserEditModal.module.css';

interface UserEditModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedUser: Partial<User>) => void;
}

export const UserEditModal = ({ user, isOpen, onClose, onSave }: UserEditModalProps) => {
  const [error, setError] = useState<string | null>(null);
  const updateUserMutation = useUpdateUser();

  const form = useForm({
    initialValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
    validate: {
      first_name: (value) => {
        if (!value.trim()) return 'Имя обязательно для заполнения';
        if (value.trim().length < VALIDATION.MIN_NAME_LENGTH) return `Имя должно содержать минимум ${VALIDATION.MIN_NAME_LENGTH} символа`;
        return null;
      },
      last_name: (value) => {
        if (!value.trim()) return 'Фамилия обязательна для заполнения';
        if (value.trim().length < VALIDATION.MIN_NAME_LENGTH) return `Фамилия должна содержать минимум ${VALIDATION.MIN_NAME_LENGTH} символа`;
        return null;
      },
      email: (value) => {
        if (!value.trim()) return 'Email обязателен для заполнения';
        if (!VALIDATION.EMAIL_REGEX.test(value)) return 'Введите корректный email адрес';
        return null;
      },
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setError(null);
    
    const updatedUser = {
      ...user,
      ...values,
    };
    
    updateUserMutation.mutate(updatedUser, {
      onSuccess: () => {
        onSave(values);
        onClose();
      },
      onError: () => {
        setError('Произошла ошибка при сохранении пользователя');
      },
    });
  };

  const handleCancel = () => {
    form.reset();
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCancel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Редактировать пользователя</h2>
        <button className={styles.closeButton} onClick={handleCancel}>
          ×
        </button>
      </div>
      
      <form onSubmit={form.onSubmit(handleSubmit)} className={styles.modalBody}>
        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}
        
        <div className={styles.formGroup}>
          <TextInput
            label="Имя"
            {...form.getInputProps('first_name')}
            className={styles.input}
            disabled={updateUserMutation.isPending}
          />
        </div>
        
        <div className={styles.formGroup}>
          <TextInput
            label="Фамилия"
            {...form.getInputProps('last_name')}
            className={styles.input}
            disabled={updateUserMutation.isPending}
          />
        </div>
        
        <div className={styles.formGroup}>
          <TextInput
            label="Email"
            type="email"
            {...form.getInputProps('email')}
            className={styles.input}
            disabled={updateUserMutation.isPending}
          />
        </div>
        
        <div className={styles.buttonGroup}>
          <Button 
            type="button" 
            onClick={handleCancel} 
            variant="outline"
            disabled={updateUserMutation.isPending}
          >
            Отмена
          </Button>
          <Button 
            type="submit"
            disabled={updateUserMutation.isPending}
          >
            {updateUserMutation.isPending ? 'Сохранение...' : 'Сохранить'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
