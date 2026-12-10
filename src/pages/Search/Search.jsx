import { useState, useEffect } from "react";
import style from "./Search.module.css";
import Card from "../../components/Card/Card"

function Search() {
    // Variablerna
    const [allCountries, setAllCountries] = useState([]);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Hämta alla länder i Oceanien
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("https://countries.dev/region/oceania");
                if (!response.ok) {
                    throw new Error("Kunde inte hämta länder");
                }
                const data = await response.json();
                setAllCountries(data);
                setLoading(false);
            } catch {
                setError("Något gick fel vid hämtning av länder.");
                setLoading(true);
            }
        }
        fetchData();
    }, []);

    // Funktionen för att söka efter ett land
    async function searchContry(e) {
        e.preventDefault();
        // Texten för sökningen i gemener
        const searchTerm = query.trim().toLowerCase();

        // Om det inte finns någon skriftlig text i sökningen
        if (!searchTerm) {
            setResults([]);
            setError("Skriv in ett land för att söka.");
            return
        }

        // Filtrera alla länder som matchar searchTerm
        const filtered = allCountries.filter((country) =>
            country.name.toLowerCase().includes(searchTerm)
        )

        // Om det inte finns något land med det namnet visas ett enkelt felmeddelande
        if (filtered.length === 0) {
            setResults([]);
            setError("Inga träffar hittades i Oceanien.");
            return;
        }

        setError("")
        setResults(filtered);
    }

    return (
        <>
            <div className={style.container}>
                <h1>Sök</h1>
                <form onSubmit={searchContry} className={style.form}>
                    <input type="text" className={style.input} placeholder="Sök efter..."
                        value={query} onChange={(e) => setQuery(e.target.value)} />
                    <button type="submit" className={style.button}>Sök</button>
                </form>

                {loading && <p className={style.status}>Laddar...</p>}
                {error && <p className={style.error}>{error}</p>}

                <div className={style.grid}>
                    {results.map((country) => (
                        <Card key={country.alpha3Code} name={country.name} flag={country.flags.png} alphaCode={country.alpha3Code} />
                    ))}
                </div>
            </div>
        </>
    )
}
export default Search