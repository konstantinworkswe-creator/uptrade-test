import { IconUsers } from '@tabler/icons-react';
import { type NavigationItem } from '../../shared/ui/sidebar/Sidebar';

export const userNavigationItems: NavigationItem[] = [
  {
    path: '/',
    label: 'Пользователи',
    icon: <IconUsers size={20} />,
  },
];