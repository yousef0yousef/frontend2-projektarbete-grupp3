
import { NavLink, Outlet } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";

function Layout() {
  const { favorites } = useFavorites();

  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Hem</NavLink>
          <NavLink to="/sok">Sök</NavLink>
          <NavLink to="/min-samling">
            Min Samling ({favorites.length})
          </NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>&copy; 2026</p>
      </footer>
    </>
  );
}

export default Layout;
