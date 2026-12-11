export const POSTER_URL = "https://image.tmdb.org/t/p/w342";
export const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";

const tmdbFetch = async (path, signal) => {
    const separator = path.includes("?") ? "&" : "?";

    const response = await fetch(`https://api.themoviedb.org/3${path}${separator}language=pl-PL`, {
        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
        },
        signal: signal
    });

    if (!response.ok) {
        throw new Error(response.status);
    }

    return response.json();
}

export function getPopular(page, signal) {
    return tmdbFetch(`/movie/popular?page=${page}`, signal);
}

export function getMovie(movieId, signal) {
    return tmdbFetch(`/movie/${movieId}`, signal);
}

export function searchMovies(query, signal) {
    return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}`, signal);
}

export function getGenres(signal) {
    return tmdbFetch("/genre/movie/list", signal);
}

export function getMoviesByGenre(genreId, signal) {
    return tmdbFetch(`/discover/movie?with_genres=${genreId}`, signal);
}
