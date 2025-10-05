import { Outlet } from 'react-router-dom';
import { Layout } from '../../shared/ui';
import { userNavigationItems } from '../../entities/user/navigation';

export const RootLayout = () => {
  return (
    <Layout 
      title="Управление пользователями"
      navigationItems={userNavigationItems}
      sidebarTitle="Навигация"
    >
      <Outlet />
    </Layout>
  );
};
