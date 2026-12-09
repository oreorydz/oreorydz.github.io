import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import ErrorComponent from "./components/ErrorComponent";
import DiscoverPage from "./pages/DiscoverPage";
import WatchlistPage from "./pages/WatchlistPage";
import WatchedPage from "./pages/WatchedPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorComponent />,
        children: [
            {
                index: true,
                element: <DiscoverPage />
            },
            {
                path: "do-obejrzenia",
                element: <WatchlistPage />
            },
            {
                path: "obejrzane",
                element: <WatchedPage />
            },
            {
                path: "film/:movieId",
                element: <MovieDetailsPage />
            }
        ]
    }
]);
