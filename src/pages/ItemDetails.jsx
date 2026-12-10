
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFavorites } from "../context/FavoritesContext";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { favorites, toggleFavorite } = useFavorites();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountry() {
      try {
        const response = await fetch(
          `https://countries.dev/alpha/${id}`
        );

        if (!response.ok) {
          throw new Error("Landet hittades inte");
        }

        const data = await response.json();
        setCountry(data);

      } catch (error) {
        setError(error.message);
        console.log("Fel vid hämtning av land:", error);

      } finally {
        setLoading(false);
      }
    }

    fetchCountry();
  }, [id]);

  if (loading) {
    return <p>Laddar...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!country) {
    return <p>Landet kunde inte hittas.</p>;
  }

  const isCountryFavorite = favorites.some(
    (favorite) =>
      favorite.alpha2Code === country.alpha2Code ||
      favorite.alpha3Code === country.alpha3Code
  );

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        Tillbaka
      </button>

      <h1>Landets detaljer: {country.name}</h1>

      <img
        src={country.flags?.png}
        alt={`Flagga för ${country.name}`}
        width="200"
      />

      <p>Land: {country.name}</p>
      <p>Huvudstad: {country.capital}</p>
      <p>Region: {country.region}</p>
      <p>Befolkning: {country.population}</p>

      <button onClick={() => toggleFavorite(country)}>
        {isCountryFavorite
          ? "Ta bort från favoriter"
          : "Lägg till i favoriter"}
      </button>
    </div>
  );
}

export default ItemDetails;
