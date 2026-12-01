import { createBrowserRouter } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import { catalogLoader } from './loaders/catalogLoader';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <CatalogPage />,
    loader: catalogLoader,
  },
]);
