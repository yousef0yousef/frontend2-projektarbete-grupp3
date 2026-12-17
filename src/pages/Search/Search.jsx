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

    // Hämta de senaste sparade sökorden från localstorage och lägg in dem i array recentSearches
    const [recentSearches, setRecentSearches] = useState(() => {
        try {
            const saved = localStorage.getItem("recentSavedSearches");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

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
            } catch {
                setError("Något gick fel vid hämtning av länder.");
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    // Spara de senaste sökorden
    function saveSearch(word) {
        const list = [word];

        for (let i = 0; i < recentSearches.length; i++) {
            const oldWord = recentSearches[i];
            if (oldWord.toLowerCase() !== word.toLowerCase()) {
                list.push(oldWord);
            }
            if (list.length === 5) {
                break;
            }
        }

        setRecentSearches(list);
        localStorage.setItem("recentSavedSearches", JSON.stringify(list));
    }

    // Funktionen för att söka efter ett land
    function searchCountry(e) {
        e.preventDefault();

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
        saveSearch(query.trim());
    }

    function handleRecentClick(word) {
        setQuery(word);
        const searchTerm = word.trim().toLowerCase();
        const filtered = allCountries.filter((country) =>
            country.name.toLowerCase().includes(searchTerm)
        );
        setError("");
        setResults(filtered);
        saveSearch(word);
    }

    return (
        <>
            <div className={style.container}>
                <h1>Sök</h1>
                <form onSubmit={searchCountry} className={style.form}>
                    <input type="text" id="search-input" name="search" className={style.input} placeholder="Sök efter..."
                        value={query} onChange={(e) => setQuery(e.target.value)} />
                    <button type="submit" className={style.button}>Sök</button>
                </form>

                {
                    recentSearches.length > 0 && (
                        <div className={style.recent}>
                            <p className={style.recentTitle}>Senaste sökningar:</p>
                            <div className={style.recentList}>
                                {
                                    recentSearches.map((word) => (
                                        <button key={word} type="button" className={style.recentBtn} onClick={() => handleRecentClick(word)}>
                                            {word}
                                        </button>
                                    ))
                                }
                            </div>
                        </div>
                    )
                }

                {loading && <p className={style.loading}>Laddar...</p>}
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