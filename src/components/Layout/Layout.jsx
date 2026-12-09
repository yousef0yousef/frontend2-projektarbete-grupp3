import {  NavLink, Outlet } from "react-router-dom"

function Layout () {

    return (
        <>
        <header>
            <nav>
                <NavLink to="/">Hem</NavLink>
                <NavLink to="/sok">Sök</NavLink>
                <NavLink to="/samling">Min Samling</NavLink>
            </nav>
        </header>
        <main>
            <Outlet />
        </main>
        <footer>
        <p>&copy; 2026</p>
        </footer>
        </>
    )
}
export default Layout