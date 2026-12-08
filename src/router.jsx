import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout.jsx'
import ErrorComponent from './components/ErrorComponent.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import WatchlistPage from './pages/WatchlistPage.jsx'
import WatchedPage from './pages/WatchedPage.jsx'
import MovieDetailsPage from './pages/MovieDetailsPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorComponent />,
    children: [
      {
        // Trasa bez ścieżki: błędy stron renderują się wewnątrz Layoutu (z nawigacją)
        errorElement: <ErrorComponent />,
        children: [
          { index: true, element: <DiscoverPage /> },
          { path: 'do-obejrzenia', element: <WatchlistPage /> },
          { path: 'obejrzane', element: <WatchedPage /> },
          { path: 'film/:movieId', element: <MovieDetailsPage /> },
        ],
      },
    ],
  },
])
