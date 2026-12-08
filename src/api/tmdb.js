const BASE_URL = 'https://api.themoviedb.org/3'
const LANGUAGE = 'pl-PL'

export const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w342'

async function tmdbFetch(path, { params = {}, signal } = {}) {
  const token = import.meta.env.VITE_TMDB_TOKEN

  const url = new URL(`${BASE_URL}${path}`)
  url.search = new URLSearchParams({ language: LANGUAGE, ...params }).toString()

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Błąd TMDB: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

export function getPopular(page = 1, { signal } = {}) {
  return tmdbFetch('/movie/popular', { params: { page }, signal })
}
