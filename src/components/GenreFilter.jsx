import { useEffect, useState } from "react";
import { getGenres } from "../api/tmdb";

function GenreFilter({ genre, onChange }) {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        const controller = new AbortController();

        const fetchGenres = async () => {
            try {
                const data = await getGenres(controller.signal);
                setGenres(data.genres);
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.log(err);
                }
            }
        }

        fetchGenres();

        return () => controller.abort();
    }, []);

    return (
        <select className="genre-filter" value={genre} onChange={(e) => onChange(e.target.value)}>
            <option value="">Wszystkie gatunki</option>
            {genres.map(g => (
                <option key={g.id} value={g.id}>{g.name}</option>
            ))}
        </select>
    );
}

export default GenreFilter;
