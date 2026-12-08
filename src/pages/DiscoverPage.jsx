import { useEffect, useState } from 'react'
import { getPopular } from '../api/tmdb.js'
import MovieGrid from '../components/MovieGrid.jsx'

function DiscoverPage() {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovies() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getPopular(1, { signal: controller.signal })
        setMovies(data.results)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadMovies()

    return () => controller.abort()
  }, [])

  return (
    <section className="page">
      <h1>Odkrywaj</h1>
      {isLoading && <p className="status">Ładowanie popularnych filmów…</p>}
      {error && (
        <p className="status status--error" role="alert">
          Nie udało się pobrać filmów. {error}
        </p>
      )}
      {!isLoading && !error && <MovieGrid movies={movies} />}
    </section>
  )
}

export default DiscoverPage
