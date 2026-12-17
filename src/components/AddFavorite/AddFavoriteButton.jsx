import { FavoritesContext} from "../../context/FavoritesContext";
import { useContext } from "react";
export default function AddFavoriteButton ({name, flag, alphaCode}) {
 const { addFavorite, isFavorite } = useContext(FavoritesContext)

    const favorite = isFavorite(alphaCode);

    const country = {
        name: name,
        alpha3Code: alphaCode,
        flags: {
            png: flag
        }
    };
    return (
        <button
                type="button"
                onClick={() => addFavorite(country)}
            >
                {favorite
                    ? "Ta bort från favoriter"
                    : "Lägg till som favorit"}
            </button>
    )
}