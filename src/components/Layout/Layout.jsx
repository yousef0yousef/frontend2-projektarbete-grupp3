import { NavLink, Outlet } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import style from "./Layout.module.css";

function Layout() {
    const { favorites } = useFavorites();

    return (
        <>
            <header className={style.header}>
                <nav className={style.navbar}>
                    <NavLink
                        className={({ isActive }) =>
                            isActive ? `${style.link} ${style.active}` : style.link
                        }
                        to="/"
                    >
                        Hem
                    </NavLink>

                    <NavLink
                        className={({ isActive }) =>
                            isActive ? `${style.link} ${style.active}` : style.link
                        }
                        to="/sok"
                    >
                        Sök
                    </NavLink>

                    <NavLink
                        className={({ isActive }) =>
                            isActive ? `${style.link} ${style.active}` : style.link
                        }
                        to="/min-samling"
                    >
                        Min Samling ({favorites.length})
                    </NavLink>
                </nav>
            </header>

            <main className={style.main}>
                <Outlet />
            </main>

            <footer className={style.footer}>
                <p>&copy; 2026</p>
            </footer>
        </>
    );
}

export default Layout;