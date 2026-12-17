import { Link } from "react-router-dom";
import style from "./Card.module.css";

import AddFavorite from "../AddFavorite/AddFavorite";

function Card({ name, flag, alphaCode }) {
   

    return (

        <div className={style.card}>
            <img src={flag} alt={`Bild på ${name}s flagga`} className={style.image}/>
            <h2 className={style.name}>{name}</h2>
            <Link className={style.link} to={`/land/${alphaCode}`} >
            Visa mer
            </Link>
            <AddFavorite name={name} flag={flag} alphaCode={alphaCode} />
        </div>
    );
}
export default Card