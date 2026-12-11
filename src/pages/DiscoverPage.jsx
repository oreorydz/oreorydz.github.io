import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { getMoviesByGenre, getPopular, searchMovies } from "../api/tmdb";
import MovieGrid from "../components/MovieGrid";
import GenreFilter from "../components/GenreFilter";

function DiscoverPage() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("szukaj");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [genre, setGenre] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchMovies = async () => {
            setLoading(true);
            setError(null);

            try {
                let data;
                if (query) {
                    data = await searchMovies(query, controller.signal);
                } else if (genre) {
                    data = await getMoviesByGenre(genre, controller.signal);
                } else {
                    data = await getPopular(1, controller.signal);
                }
                setMovies(data.results);
                setLoading(false);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    setLoading(false);
                }
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [query, genre]);

    return (
        <div>
            <h1>{query ? `Wyniki wyszukiwania: ${query}` : "Odkrywaj"}</h1>

            {!query && <GenreFilter genre={genre} onChange={setGenre} />}

            {loading && <p>Ładowanie...</p>}
            {error && <p className="error">Nie udało się pobrać filmów (błąd {error})</p>}
            <MovieGrid movies={movies} />
        </div>
    );
}

export default DiscoverPage;
