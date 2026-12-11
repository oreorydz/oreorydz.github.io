import { useContext } from "react";
import MovieGrid from "../components/MovieGrid";
import { WatchedContext } from "../context/WatchedContext";

function WatchedPage() {
    const { watched } = useContext(WatchedContext);

    return (
        <div>
            <h1>Obejrzane</h1>

            <MovieGrid movies={watched} />
        </div>
    );
}

export default WatchedPage;
