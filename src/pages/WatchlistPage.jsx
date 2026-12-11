import { useContext } from "react";
import MovieGrid from "../components/MovieGrid";
import { WatchlistContext } from "../context/WatchlistContext";

function WatchlistPage() {
    const { watchlist } = useContext(WatchlistContext);

    return (
        <div>
            <h1>Do obejrzenia</h1>

            <MovieGrid movies={watchlist} />
        </div>
    );
}

export default WatchlistPage;
