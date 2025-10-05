import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../../entities/user/model';
import { Button } from '../../shared/ui';
import { UserEditModal } from '../../features/user-edit';
import { useNotifications } from '../../shared/hooks/useCustomNotifications';
import { type AppError } from '../../shared/types/errors';
import styles from './UserPage.module.css';

export const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = id ? parseInt(id) : 0;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const { data, error, isError } = useUser(userId);
  const { showError } = useNotifications();
  const lastShownErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (isError && error) {
      const appError = error as AppError;
      const errorMessage = appError?.message || 'Произошла ошибка при загрузке пользователя';
      const errorKey = `${userId}-${errorMessage}`;
      
      if (lastShownErrorRef.current !== errorKey) {
        lastShownErrorRef.current = errorKey;
        showError(errorMessage);
      }
    } else if (!isError) {
      lastShownErrorRef.current = null;
    }
  }, [isError, error, showError, userId]);

  if (!data && !isError) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    const appError = error as AppError;
    return (
      <div>
        <h1>Ошибка загрузки пользователя</h1>
        <p>{appError?.message || 'Неизвестная ошибка'}</p>
        <Button onClick={() => navigate('/')}>Назад к пользователям</Button>
      </div>
    );
  }

  const user = data?.data;


  if (!user) {
    return (
      <div>
        <h1>Пользователь не найден</h1>
        <Button onClick={() => navigate('/')}>Назад к пользователям</Button>
      </div>
    );
  }

  return (
    <div>
      <div className={styles.backButton}>
        <Button onClick={() => navigate('/')}>Назад к пользователям</Button>
      </div>
      
      <div className={styles.userHeader}>
        <img 
          src={user.avatar} 
          alt={`${user.first_name} ${user.last_name}`}
          className={styles.userAvatar}
        />
        <div className={styles.userInfo}>
          <h1 className={styles.userName}>
            {user.first_name} {user.last_name}
          </h1>
          <p className={styles.userId}>
            ID: {user.id}
          </p>
        </div>
        <div className={styles.editButton}>
          <Button onClick={() => setIsEditModalOpen(true)} variant="outline">
            Редактировать
          </Button>
        </div>
      </div>

      <div className={styles.contactCard}>
        <h3 className={styles.contactTitle}>
          Контактная информация
        </h3>
        <p className={styles.contactInfo}>
          <strong>Email:</strong> {user.email}
        </p>
      </div>

      <UserEditModal
        user={user}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={() => {}}
      />
    </div>
  );
};
