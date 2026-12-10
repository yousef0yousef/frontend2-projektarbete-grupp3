
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "../../components/FavoritesContext";

function Countries() {
  const { alpha3Code } = useParams();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function getCountryData() {
      try {
        const res = await fetch(
          `https://countries.dev/alpha/${alpha3Code}`
        );

        if (!res.ok) {
          throw new Error("Kunde inte hämta landets information");
        }

        const data = await res.json();
        setCountry(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getCountryData();
  }, [alpha3Code]);

  if (loading) {
    return <p>Laddar...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!country) {
    return <p>Landet kunde inte hittas.</p>;
  }

  return (
    <>
      <button onClick={() => navigate(-1)}>
        Tillbaka
      </button>

      <h1>{country.name}</h1>

      <img
        src={country.flags?.png}
        alt={`Flagga för ${country.name}`}
        width="200"
      />

      <p>Huvudstad: {country.capital}</p>
      <p>Region: {country.region}</p>
      <p>Befolkning: {country.population}</p>

      <button onClick={() => toggleFavorite(country)}>
        {favorites.some(
          (favorite) =>
            favorite.alpha2Code === country.alpha2Code
        )
          ? "Ta bort från favoriter"
          : "Lägg till i favoriter"}
      </button>
    </>
  );
}

export default Countries;
