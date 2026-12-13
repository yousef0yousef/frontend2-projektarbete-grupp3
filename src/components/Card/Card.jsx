
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import style from "./Card.module.css";

function Card({ name, flag, alphaCode }) {
    const { toggleFavorite, isFavorite } = useFavorites();

    const favorite = isFavorite(alphaCode);

    const country = {
        name: name,
        alpha3Code: alphaCode,
        flags: {
            png: flag
        }
    };

    return (
        <div className={style.card}>
            <img
                src={flag}
                alt={`Bild på ${name}s flagga`}
                className={style.image}
            />

            <h2 className={style.name}>{name}</h2>

            <Link
                className={style.btn_link}
                to={`/land/${alphaCode}`}
            >
                <button className={style.btn}>
                    Visa mer info
                </button>
            </Link>

            <button
                type="button"
                onClick={() => toggleFavorite(country)}
            >
                {favorite
                    ? "Ta bort från favoriter"
                    : "Lägg till som favorit"}
            </button>
        </div>
    );
}

export default Card;
