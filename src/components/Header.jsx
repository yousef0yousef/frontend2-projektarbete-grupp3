
import { Link } from "react-router-dom";
import { useFavorites } from "./FavoritesContext";

function Header() {
  const { favorites } = useFavorites();

  return (
    <header>
      <h1>Countries App</h1>

      <nav>
        <Link to="/">Hem</Link>

        <Link to="/favorites">
          Favoriter ({favorites.length})
        </Link>
      </nav>
    </header>
  );
}

export default Header;
