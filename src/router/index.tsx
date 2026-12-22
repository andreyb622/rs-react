import { createBrowserRouter, replace } from 'react-router';
import MainLayout from '../layout/MainLayout';
import AboutPage from '../pages/AboutPage';
import { characterDetailsLoader } from '../pages/CharacterList/CharacterDetailsLoader';
import CharacterDetailsPanel from '../pages/CharacterList/CharacterDetailsPanel';
import { characterListLoader } from '../pages/CharacterList/CharacterListLoader';
import CharacterListPage from '../pages/CharacterList/CharacterListPage';
import NotFoundPage from '../pages/NotFoundPage';

export const router = createBrowserRouter(
  [
    {
      element: <MainLayout />,
      children: [
        {
          errorElement: <NotFoundPage />,
          children: [
            {
              index: true,
              loader: () => replace('/characters'),
            },
            {
              path: 'characters',
              element: <CharacterListPage />,
              loader: characterListLoader,
              children: [
                {
                  path: ':id',
                  element: <CharacterDetailsPanel />,
                  loader: characterDetailsLoader,
                },
              ],
            },
            {
              path: 'about',
              element: <AboutPage />,
            },
            {
              path: '*',
              element: <NotFoundPage />,
            },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
