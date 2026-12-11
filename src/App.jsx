import { useState } from "react";
import { RouterProvider } from "react-router";
import { router } from "./router";
import { WatchlistContext } from "./context/WatchlistContext";

function App() {
    const [watchlist, setWatchlist] = useState([]);

    function toggleWatchlist(movie) {
        if (watchlist.some(m => m.id === movie.id)) {
            setWatchlist(watchlist.filter(m => m.id !== movie.id));
        } else {
            setWatchlist([...watchlist, movie]);
        }
    }

    return (
        <WatchlistContext value={{ watchlist, toggleWatchlist }}>
            <RouterProvider router={router} />
        </WatchlistContext>
    );
}

export default App;
