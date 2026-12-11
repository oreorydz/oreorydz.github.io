import { useContext } from "react";
import { WatchedContext } from "../context/WatchedContext";

function WatchedButton({ movie }) {
    const { watched, toggleWatched } = useContext(WatchedContext);
    const isWatched = watched.some(m => m.id === movie.id);

    return (
        <button className="list-button" onClick={() => toggleWatched(movie)}>
            {isWatched ? "Usuń z obejrzanych" : "Obejrzane"}
        </button>
    );
}

export default WatchedButton;
