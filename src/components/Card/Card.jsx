import { Link } from "react-router-dom"

function Card ({name, flag, alphaCode}) {

    
    return (
        
        <div >
            <img src={flag} alt={`Bild på ${name}s flagga`} />
            <h2>{name}</h2>
            <Link to={`/country/${alphaCode}`} >
            <button>Visa mer info</button>
            </Link>
            
        </div>
        
    )
}
export default Card