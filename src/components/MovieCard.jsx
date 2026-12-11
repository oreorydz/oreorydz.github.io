import { Link } from "react-router";
import { POSTER_URL } from "../api/tmdb";
import WatchlistButton from "./WatchlistButton";
import WatchedButton from "./WatchedButton";

function MovieCard({ movie }) {
    return (
        <div className="movie-card">
            <Link to={`/film/${movie.id}`}>
                <img src={POSTER_URL + movie.poster_path} alt={movie.title} />
                <h2>{movie.title}</h2>
                <p>{movie.release_date.slice(0, 4)} ★ {movie.vote_average.toFixed(1)}</p>
            </Link>

            <WatchlistButton movie={movie} />
            <WatchedButton movie={movie} />
        </div>
    );
}

export default MovieCard;
