import { Link } from "react-router-dom";
import style from "./Card.module.css";
import { FavoritesContext, useFavorites } from "../../context/FavoritesContext";
import { useContext } from "react";

function Card({ name, flag, alphaCode }) {
    const { toggleFavorite, isFavorite,  } = useFavorites();
    const { addFavorite } = useContext(FavoritesContext)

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
            <img src={flag} alt={`Bild på ${name}s flagga`} className={style.image}/>
            <h2 className={style.name}>{name}</h2>
            <Link className={style.link} to={`/land/${alphaCode}`} >
            Visa mer
            </Link>
            <button
                type="button"
                onClick={() => addFavorite(country)}
            >
                {favorite
                    ? "Ta bort från favoriter"
                    : "Lägg till som favorit"}
            </button>
        </div>
    );
}
export default Card