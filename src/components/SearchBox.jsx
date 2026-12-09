import { useRef } from "react";
import { useNavigate } from "react-router";

function SearchBox() {
    const inputRef = useRef(null);
    const navigate = useNavigate();

    function handleClick() {
        navigate(`/?szukaj=${encodeURIComponent(inputRef.current.value)}`);
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") {
            handleClick();
        }
    }

    return (
        <>
            <div className="search-box">
                <input ref={inputRef} placeholder="Szukaj..." onKeyDown={handleKeyDown} />
                <button onClick={handleClick}>Szukaj</button>
            </div>
        </>
    );
}

export default SearchBox;
