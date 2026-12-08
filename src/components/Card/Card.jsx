

function Card ({lander}) {

    
    return (
        
        <div >
            <img src={lander.flags.png} alt={`Bild på ${lander.name}s flagga`} />
            <h2>{lander.name}</h2>
            
        </div>
        
    )
}
export default Card