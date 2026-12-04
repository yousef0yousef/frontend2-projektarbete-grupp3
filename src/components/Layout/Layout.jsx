import { Link, Outlet } from "react-router-dom"
import "./layout.module.css"
function Layout () {

    return (
        <>
        <header>
            <nav>
                <Link to="/">Hem</Link>
                <Link to="/land">Land</Link>
                <Link to="/sok">Sök</Link>
                <Link to="/min-samling">Min Samling</Link>
            </nav>
            <h1>Välkommen till Namn på vår webbsida</h1>
        </header>
        <main>
            <Outlet />
        </main>
        <footer>

        </footer>
        </>
    )
}
export default Layout