import { FavoritesContext} from "../../context/FavoritesContext";
import { useContext } from "react";
import style from "./AddFavoriteButton.module.css"
export default function AddFavoriteButton ({name, flag, alphaCode}) {
 const { addFavorite, isFavorite } = useContext(FavoritesContext)
    const emptyHeart = <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={style.heart}>
  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
</svg>

    const fullHeart = <svg width="36" height="36" viewBox="0 0 24 24" fill="#FF1493" stroke="#ffffff"  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
 className={style.heart}> <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
</svg>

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
                className={style.button}
            >
                {favorite
                    ? fullHeart
                    : emptyHeart}
            </button>
    )
}