import { Outlet } from "react-router";
import Navigation from "./Navigation";
import SearchBox from "./SearchBox";

function Layout() {
    return (
        <div className="layout">
            <header className="header">
                <span className="logo">Planer seansów</span>
                <Navigation />
            </header>

            <SearchBox />

            <main className="main">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
