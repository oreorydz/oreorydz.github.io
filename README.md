Aplikacja do przeglądania filmów i planowania seansów, pozwala odkrywać
popularne filmy, wyszukiwać je po tytule, filtrować po gatunku, oglądać
szczegóły filmu oraz prowadzić dwie listy: do obejrzenia" i obejrzane

1. DOKUMENTACJA API

  tmdbFetch(path, signal)
    - dokleja adres bazowy https://api.themoviedb.org/3
    - wysyła nagłówek Authorization: Bearer <token tmdb>
    - przekazuje signal z AbortController (pozwala anulować zapytanie)
    - gdy odpowiedź nie jest OK wyrzuca błąd
    - w przeciwnym razie zwraca sparsowany JSON

Funkcje eksportowane:

  getPopular(page, signal)
    GET /movie/popular?page=<page>
    Zwraca { page, results: [film, ...], total_pages, ... }
    Używane na stronie Odkrywaj, gdy nie ma wyszukiwania ani gatunku

  getMovie(movieId, signal)
    GET /movie/<movieId>
    Zwraca jeden film ze szczegółami (runtime, genres, overview, ...)

  searchMovies(query, signal)
    GET /search/movie?query=<query>   (query kodowane encodeURIComponent)
    Zwraca { results: [...] } jak getPopular

  getGenres(signal)
    GET /genre/movie/list
    Zwraca { genres: [{ id, name }, ...] }

  getMoviesByGenre(genreId, signal)
    GET /discover/movie?with_genres=<genreId>
    Zwraca { results: [...] } - filmy z danego gatunku

Stałe:
  POSTER_URL   = https://image.tmdb.org/t/p/w342   (plakaty na kartach)
  BACKDROP_URL = https://image.tmdb.org/t/p/w1280  (tło na stronie filmu)

Używane pola obiektu filmu z TMDB:
  id, title, poster_path, backdrop_path, release_date,
  vote_average, overview, runtime, genres , genre_ids


2. DOKUMENTACJA KOMPONENTÓW

  /                 -> DiscoverPage - Odkrywaj
  /do-obejrzenia    -> WatchlistPage - Do obejrzenia
  /obejrzane        -> WatchedPage - Obejrzane
  /film/:movieId    -> MovieDetailsPage - Informacje o poszczególnym filmie
  każda nieznana    -> ErrorComponent - błedy.

- App
  Funkcje:
    toggleWatchlist – dodaje film do Do obejrzenia albo go usuwa
    toggleWatched   – dodaje do Obejrzane albo usuwa
  Udostępnia je przez konteksty

- Layout
  Wspólny szkielet każdej strony, nagłówek z logo i navigation,
  pod nim SearchBox, main i reszta strony

- Navigation
  Trzy linki NavLink o zmiennych klasach CSS

- SearchBox
  Pole tekstowe z useRef i button Szukaj
  Po kliknięciu albo Enterze przechodzi pod adres /?szukaj=<tekst>.

- GenreFilter
  Pobiera listę gatunków z TMDB w useEffect i pokazuje

- MovieGrid
  dla każdego filmu renderuje MovieCard 

- MovieCard
  Plakat, tytuł, rok i ocena jako link do /film/:id oraz dwa przyciski - do obejrzenia i obejrzane

 - WatchedButton/WatchlistButton
  Czytają listę i funkcję toggle z kontekstu
  Tekst zależy od tego, czy film jest na liście:
  Do obejrzenia/Usuń z listy
  Obejrzane/Usuń z obejrzanych

- DiscoverPage
  Czyta ?szukaj= 
  W useEffect pobiera filmy - 1. wyszukiwanie 2. gatunek 3. popularne

- MovieDetailsPage
  Czyta movieId
  Pokazuje szczegóły - tło, tytuł, przyciski list, ocena, premiera, czas, gatunki, opis

- WatchedPage/WatchlistPage
  Biorą listę z kontekstu i pokazują ją w MovieGrid


3. UZASADNIENIE DECYZJI TECHNICZNYCH (ADR)

Vite - szablon i setup
TMDB - api bez serwera, token widoczny w kodzie stronyy, wszystkie zapytania w jednym pliku .js
useEffect i AbortController - stare odpowiedzi nie nadpisują nowych danych, nie ma aktualizacji stanu po opuszczeniu strony, nie ma potrzeby na inne biblioteki
parametr w adresie - dziala odswiezanie i przycisk wstecz