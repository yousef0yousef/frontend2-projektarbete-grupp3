import { Link } from "react-router-dom"
import style from "./Card.module.css"
function Card ({name, flag, alphaCode}) {

    
    return (
        
        <div className={style.card}>
            <img src={flag} alt={`Bild på ${name}s flagga`} className={style.image}/>
            <h2 className={style.name}>{name}</h2>
            <Link className={style.btn_link} to={`/land/${alphaCode}`} >
            <button className={style.btn}>Visa mer info</button>
            </Link>
            
        </div>
        
    )
}
export default Card