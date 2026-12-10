import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../../context/FavoritesContext";
import Card from "../../components/Card/Card";

function MyCollection() {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);

    if (favorites.length === 0) {
        return (
            <>
                <h1>Min samling</h1>
                <p>Du har inga favoriter än</p>
                <Link to="/">Gå till Hem</Link>
            </>
        );
    }

    return (
        <>
            <h1>Min samling</h1>

            <section>
                {favorites.map((fav) => (
                    <div key={fav.alpha3Code}>
                        <Card
                            name={fav.name}
                            flag={fav.flag ?? fav.flags?.png}
                            alphaCode={fav.alpha3Code}
                        />

                        <button onClick={() => toggleFavorite(fav)}>
                            Ta bort från favoriter
                        </button>
                    </div>
                ))}
            </section>
        </>
    );
}

export default MyCollection;