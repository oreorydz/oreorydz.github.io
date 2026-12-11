import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { BACKDROP_URL, getMovie } from "../api/tmdb";
import WatchlistButton from "../components/WatchlistButton";
import WatchedButton from "../components/WatchedButton";

function MovieDetailsPage() {
    const { movieId } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchMovie = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await getMovie(movieId, controller.signal);
                setMovie(data);
                setLoading(false);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    setLoading(false);
                }
            }
        }

        fetchMovie();

        return () => controller.abort();
    }, [movieId]);

    if (loading) {
        return <p>Ładowanie...</p>;
    }

    if (error === "404") {
        return (
            <div>
                <h1>Nie znaleziono filmu</h1>
                <Link to="/">Wróć do strony głównej</Link>
            </div>
        );
    }

    if (error) {
        return <p className="error">Nie udało się pobrać filmu (błąd {error})</p>;
    }

    return (
        <div className="movie-details">
            <img src={BACKDROP_URL + movie.backdrop_path} alt={movie.title} className="backdrop" />
            <h1>{movie.title}</h1>

            <WatchlistButton movie={movie} />
            <WatchedButton movie={movie} />

            <ul>
                <li>Ocena: {movie.vote_average.toFixed(1)}</li>
                <li>Data premiery: {movie.release_date}</li>
                <li>Czas trwania: {movie.runtime} min</li>
                <li>Gatunki: {movie.genres.map(genre => genre.name).join(", ")}</li>
            </ul>

            <p>{movie.overview}</p>
        </div>
    );
}

export default MovieDetailsPage;
