import { useState } from "react";
import { RouterProvider } from "react-router";
import { router } from "./router";
import { WatchlistContext } from "./context/WatchlistContext";
import { WatchedContext } from "./context/WatchedContext";

function App() {
    const [watchlist, setWatchlist] = useState([]);
    const [watched, setWatched] = useState([]);

    function toggleWatchlist(movie) {
        if (watchlist.some(m => m.id === movie.id)) {
            setWatchlist(watchlist.filter(m => m.id !== movie.id));
        } else {
            setWatchlist([...watchlist, movie]);
        }
    }

    function toggleWatched(movie) {
        if (watched.some(m => m.id === movie.id)) {
            setWatched(watched.filter(m => m.id !== movie.id));
        } else {
            setWatched([...watched, movie]);
            setWatchlist(watchlist.filter(m => m.id !== movie.id));
        }
    }

    return (
        <WatchlistContext value={{ watchlist, toggleWatchlist }}>
            <WatchedContext value={{ watched, toggleWatched }}>
                <RouterProvider router={router} />
            </WatchedContext>
        </WatchlistContext>
    );
}

export default App;
