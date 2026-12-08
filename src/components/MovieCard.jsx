import { Link } from 'react-router'
import { POSTER_BASE_URL } from '../api/tmdb.js'
import './MovieCard.css'

function MovieCard({ movie }) {
  const { id, title, poster_path: posterPath, release_date: releaseDate, vote_average: rating } = movie
  const year = releaseDate ? releaseDate.slice(0, 4) : '—'
  const ratingLabel = rating ? rating.toFixed(1) : '—'

  return (
    <article className="movie-card">
      <Link to={`/film/${id}`} className="movie-card__link">
        {posterPath ? (
          <img
            className="movie-card__poster"
            src={`${POSTER_BASE_URL}${posterPath}`}
            alt={`Plakat filmu ${title}`}
            loading="lazy"
          />
        ) : (
          <div className="movie-card__poster movie-card__poster--empty">Brak plakatu</div>
        )}
        <div className="movie-card__body">
          <h2 className="movie-card__title">{title}</h2>
          <p className="movie-card__meta">
            <span>{year}</span>
            <span className="movie-card__rating" aria-label={`Ocena ${ratingLabel}`}>
              ★ {ratingLabel}
            </span>
          </p>
        </div>
      </Link>
    </article>
  )
}

export default MovieCard
