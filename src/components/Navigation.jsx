import { NavLink } from "react-router";

function Navigation() {
    return (
        <nav className="nav">
            <NavLink to="/">Odkrywaj</NavLink>
            <NavLink to="/do-obejrzenia">Do obejrzenia</NavLink>
            <NavLink to="/obejrzane">Obejrzane</NavLink>
        </nav>
    );
}

export default Navigation;
