
import { useFavorites } from "../../components/FavoritesContext";

function MyCollection() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div>
      <h1>My Collection</h1>

      {favorites.length === 0 ? (
        <p>Du har inga favoritländer ännu.</p>
      ) : (
        favorites.map((country) => (
          <div key={country.alpha2Code}>
            <img
              src={country.flags?.png}
              alt={`Flagga för ${country.name}`}
              width="100"
            />

            <h2>{country.name}</h2>

            <button onClick={() => toggleFavorite(country)}>
              Ta bort från favoriter
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyCollection;
