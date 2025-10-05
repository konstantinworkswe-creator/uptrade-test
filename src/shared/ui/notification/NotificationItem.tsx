import { useEffect, useState } from 'react';
import { type Notification } from '../../types/notifications';
import styles from './NotificationItem.module.css';

interface NotificationItemProps {
  notification: Notification;
  onClose: (id: string) => void;
}

export const NotificationItem = ({ notification, onClose }: NotificationItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose(notification.id);
    }, 300);
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'info';
    }
  };

  const getTypeClass = () => {
    return styles[`notification-${notification.type}`];
  };

  return (
    <div 
      className={`${styles.notification} ${getTypeClass()} ${isVisible ? styles.visible : ''} ${isLeaving ? styles.leaving : ''}`}
    >
      <div className={styles.icon}>
        {getIcon()}
      </div>
      <div className={styles.content}>
        {notification.title && (
          <div className={styles.title}>
            {notification.title}
          </div>
        )}
        <div className={styles.message}>
          {notification.message}
        </div>
      </div>
      <button 
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Закрыть уведомление"
      >
        ×
      </button>
    </div>
  );
};
