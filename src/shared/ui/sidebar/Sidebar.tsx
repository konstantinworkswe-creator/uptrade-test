import { Stack, Title, UnstyledButton } from '@mantine/core';
import { type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../lib';
import styles from './Sidebar.module.css';

export interface NavigationItem {
  path: string;
  label: string;
  icon: ReactNode;
}

interface SidebarProps {
  title?: string;
  items: NavigationItem[];
}

export const Sidebar = ({ title = 'Navigation', items }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <Stack gap="xs" className={styles.sidebar}>
      <Title order={4} className={styles.title}>
        {title}
      </Title>
      
      {items.map((item) => (
        <UnstyledButton
          key={item.path}
          onClick={() => handleNavigation(item.path)}
          className={cn(styles.navButton, {
            [styles.navButtonActive]: location.pathname === item.path
          })}
        >
          <div className={styles.navContent}>
            {item.icon}
            <span className={styles.navLabel}>{item.label}</span>
          </div>
        </UnstyledButton>
      ))}
    </Stack>
  );
};
