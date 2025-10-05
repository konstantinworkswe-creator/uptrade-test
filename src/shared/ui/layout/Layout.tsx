import { AppShell, Group, Title } from '@mantine/core';
import { type ReactNode } from 'react';
import { Sidebar, type NavigationItem } from '../sidebar/Sidebar';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  navigationItems?: NavigationItem[];
  sidebarTitle?: string;
}

export const Layout = ({ 
  children, 
  title = 'Application',
  navigationItems = [],
  sidebarTitle = 'Navigation'
}: LayoutProps) => {
  return (
    <AppShell
      header={{ height: 'var(--header-height)' }}
      navbar={{ width: 'var(--sidebar-width)', breakpoint: 'xs' }}
      className={styles.layout}
    >
      <AppShell.Header className={styles.header}>
        <div className={styles.headerContent}>
          <Title order={3} className={styles.title}>
            {title}
          </Title>
        </div>
      </AppShell.Header>

      <AppShell.Navbar className={styles.navbar}>
        <Sidebar title={sidebarTitle} items={navigationItems} />
      </AppShell.Navbar>

      <AppShell.Main className={styles.main}>
        {children}
      </AppShell.Main>
    </AppShell>
  );
};
