
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./Countries.module.css";
import AddFavoriteButton from "../../components/AddFavorite/AddFavoriteButton.jsx";

function Countries() {
  const { alpha3Code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function getCountryData() {
      try {
        const res = await fetch("https://countries.dev/alpha/" + alpha3Code);

        if (!res.ok) {
          throw new Error("Kunde inte fetcha landets information");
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

  return (
    <>
      <button
        className={styles.backButton}
        onClick={() => navigate(-1)}
      >
        Tillbaka
      </button>

      <div className={styles.countryCard}>
        <h1 className={styles.countryName}>{country.name}</h1>

        <img
          className={styles.countryFlag}
          src={country.flags?.png}
          alt={`Flagga för ${country.name}`}
        />

        <div className={styles.countryInfo}>
          <p>Huvudstad: {country.capital}</p>
          <p>Region: {country.region}</p>
          <p>Befolkning: {country.population}</p>
        </div>

        <AddFavoriteButton
          name={country.name}
          flag={country.flags?.png}
          alphaCode={country.alpha3Code}
        />
      </div>
    </>
  );
}

export default Countries;
