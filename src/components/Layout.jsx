import { Outlet } from "react-router";
import Navigation from "./Navigation";
import SearchBox from "./SearchBox";

function Layout() {
    return (
        <div className="layout">
            <SearchBox />

            <header className="header">
                <span className="logo">Planer seansów</span>
                <Navigation />
            </header>

            <main className="main">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
