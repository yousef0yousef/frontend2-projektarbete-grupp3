
import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../../context/FavoritesContext";
import Card from "../../components/Card/Card";
import style from "./MyCollection.module.css";

function MyCollection() {
    const { favorites } = useContext(FavoritesContext);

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
        </div>
    );
}

export default MyCollection;
