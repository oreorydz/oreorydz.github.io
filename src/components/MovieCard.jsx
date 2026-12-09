import { Link } from "react-router";
import { POSTER_URL } from "../api/tmdb";

function MovieCard({ movie }) {
    return (
        <Link to={`/film/${movie.id}`} className="movie-card">
            <img src={POSTER_URL + movie.poster_path} alt={movie.title} />
            <h2>{movie.title}</h2>
            <p>{movie.release_date.slice(0, 4)} ★ {movie.vote_average.toFixed(1)}</p>
        </Link>
    );
}

export default MovieCard;
