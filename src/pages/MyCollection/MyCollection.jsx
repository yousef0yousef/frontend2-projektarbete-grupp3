
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../../context/FavoritesContext";
import Card from "../../components/Card/Card";
import style from "./MyCollection.module.css";

function MyCollection() {
    const { favorites } = useContext(FavoritesContext);

    const [note, setNote] = useState("");
    const [rating, setRating] = useState("");
    const [selectedCountry, setSelectedCountry] = useState("");
    const [notes, setNotes] = useState([]);
    const [errors, setErrors] = useState({});

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};

        if (selectedCountry === "") {
            newErrors.selectedCountry = "Du måste välja ett land";
        }

        if (rating === "") {
            newErrors.rating = "Du måste välja ett betyg";
        }

        if (note.trim() === "") {
            newErrors.note = "Du måste skriva en anteckning";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const country = favorites.find(
            (fav) => fav.alpha3Code === selectedCountry
        );

        setNotes([
            ...notes,
            {
                id: Date.now(),
                countryName: country?.name,
                rating: rating,
                text: note,
            },
        ]);

        setNote("");
        setRating("");
        setSelectedCountry("");
        setErrors({});
    }

    if (favorites.length === 0) {
        return (
            <div className={style.empty}>
                <h1>Min samling</h1>
                <p>Du har inga favoriter än.</p>
                <Link to="/">Gå till Hem</Link>
            </div>
        );
    }

    return (
        <div className={style.container}>
            <h1>Min samling</h1>

            <section className={style.collection}>
                {favorites.map((fav) => (
                    <div
                        className={style.favorite}
                        key={fav.alpha3Code}
                    >
                        <Card
                            name={fav.name}
                            flag={fav.flags?.png}
                            alphaCode={fav.alpha3Code}
                        />
                    </div>
                ))}
            </section>

            <h2>Skriv en anteckning</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="country">Land</label>
                    <select
                        id="country"
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                    >
                        <option value="">Välj land</option>
                        {favorites.map((fav) => (
                            <option
                                key={fav.alpha3Code}
                                value={fav.alpha3Code}
                            >
                                {fav.name}
                            </option>
                        ))}
                    </select>
                    {errors.selectedCountry && (
                        <p role="alert">{errors.selectedCountry}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="rating">Betyg</label>
                    <select
                        id="rating"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                    >
                        <option value="">Välj betyg</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    {errors.rating && (
                        <p role="alert">{errors.rating}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="note">Anteckning</label>
                    <textarea
                        id="note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                    {errors.note && (
                        <p role="alert">{errors.note}</p>
                    )}
                </div>

                <button type="submit">Spara anteckning</button>
            </form>

            {notes.length > 0 && (
                <section>
                    <h2>Mina anteckningar</h2>
                    {notes.map((item) => (
                        <article key={item.id}>
                            <h3>{item.countryName}</h3>
                            <p>Betyg: {item.rating}/5</p>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </section>
            )}
        </div>
    );
}

export default MyCollection;
