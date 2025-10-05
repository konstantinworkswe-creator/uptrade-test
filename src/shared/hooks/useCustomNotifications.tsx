import { useNotificationContext } from '../contexts/NotificationContext';

export const useNotifications = () => {
  const { showNotification } = useNotificationContext();

  const showSuccess = (message: string, title?: string) => {
    showNotification({
      type: 'success',
      title: title || 'Успешно',
      message,
      duration: 3000,
    });
  };

  const showError = (message: string, title?: string) => {
    showNotification({
      type: 'error',
      title: title || 'Ошибка',
      message,
      duration: 5000,
    });
  };

  const showInfo = (message: string, title?: string) => {
    showNotification({
      type: 'info',
      title: title || 'Информация',
      message,
      duration: 4000,
    });
  };

  const showWarning = (message: string, title?: string) => {
    showNotification({
      type: 'warning',
      title: title || 'Предупреждение',
      message,
      duration: 4000,
    });
  };

  return {
    showSuccess,
    showError,
    showInfo,
    showWarning,
  };
};
