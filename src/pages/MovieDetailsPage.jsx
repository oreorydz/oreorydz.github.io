import { useParams } from 'react-router'

function MovieDetailsPage() {
  const { movieId } = useParams()

  return (
    <section className="page">
      <h1>Szczegóły filmu</h1>
      <p className="page__meta">ID filmu: {movieId}</p>
    </section>
  )
}

export default MovieDetailsPage
