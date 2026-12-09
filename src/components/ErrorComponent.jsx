import { Link } from "react-router";

function ErrorComponent() {
    return (
        <div className="layout">
            <h1>Strona nie istnieje</h1>
            <p>Nie ma takiej strony!</p>
            <Link to="/">Wróć do strony głównej</Link>
        </div>
    );
}

export default ErrorComponent;
