import { Link, Outlet } from "react-router-dom"

function Layout () {

    return (
        <>
        <header>
            <nav>
                <Link to="/">Hem</Link>
                <Link to="/search">Sök</Link>
                <Link to="/my-collection">Min Samling</Link>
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