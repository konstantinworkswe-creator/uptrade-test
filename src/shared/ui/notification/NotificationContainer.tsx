import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { useNotificationContext } from '../../contexts/NotificationContext';
import { NotificationItem } from './NotificationItem';
import styles from './NotificationContainer.module.css';

export const NotificationContainer = () => {
  const { notifications } = useNotificationContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const portalRoot = document.getElementById('notification-root');
  if (!portalRoot) {
    return null;
  }

  return createPortal(
    <div className={styles.container}>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onClose={useNotificationContext().hideNotification}
        />
      ))}
    </div>,
    portalRoot
  );
};
