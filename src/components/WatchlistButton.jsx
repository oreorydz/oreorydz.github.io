import { useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";

function WatchlistButton({ movie }) {
    const { watchlist, toggleWatchlist } = useContext(WatchlistContext);
    const isAdded = watchlist.some(m => m.id === movie.id);

    return (
        <button className="watchlist-button" onClick={() => toggleWatchlist(movie)}>
            {isAdded ? "Usuń z listy" : "Do obejrzenia"}
        </button>
    );
}

export default WatchlistButton;
