import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

function Lander () {
const { alpha3Code } = useParams();
const [land , setLand] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(false)

useEffect(
    () => {
        async function getCountryData () {
            try {
                const res = await fetch(`https://countries.dev/alpha/${alpha3Code}`)

                 if(!res.ok) {throw new Error("Kunde inte fetcha landets information")}
            
            const data = await res.json();
            setLand(data);
        }
        catch (error) {setError(error.message)}

        finally {setLoading(false)}
        }
        getCountryData();
    }, [alpha3Code]
)
    if (loading) {return <p>Laddar...</p> }

    if (error) {return <p>{error}</p>}
    
console.log(land)
    return(
    <>
    <h1>{land.name}</h1>
    </>)
}
export default Lander