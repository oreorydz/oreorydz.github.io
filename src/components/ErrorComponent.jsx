import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import './ErrorComponent.css'

function getErrorMessage(error) {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return 'Nie znaleziono strony o podanym adresie.'
    }
    return `${error.status} ${error.statusText}`
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'Wystąpił nieznany błąd.'
}

function ErrorComponent() {
  const error = useRouteError()

  return (
    <section className="error" role="alert">
      <h1>Ups, coś poszło nie tak</h1>
      <p className="error__message">{getErrorMessage(error)}</p>
      <Link to="/" className="error__link">
        Wróć do strony głównej
      </Link>
    </section>
  )
}

export default ErrorComponent
