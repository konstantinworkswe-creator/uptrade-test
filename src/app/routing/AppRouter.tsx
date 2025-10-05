import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from '../layouts';
import { HomePage } from '../../pages/home';
import { UserPage } from '../../pages/user';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'users/:id',
        element: <UserPage />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
