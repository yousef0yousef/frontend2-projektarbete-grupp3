import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

function Countries () {
const { alpha3Code } = useParams();
const [country , setCountry] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(false)

useEffect(
    () => {
        async function getCountryData () {
            try {
                const res = await fetch(`https://countries.dev/alpha/${alpha3Code}`)

                 if(!res.ok) {throw new Error("Kunde inte fetcha landets information")}
            
            const data = await res.json();
            setCountry(data);
        }
        catch (error) {setError(error.message)}

        finally {setLoading(false)}
        }
        getCountryData();
    }, [alpha3Code]
)
    if (loading) {return <p>Laddar...</p> }

    if (error) {return <p>{error}</p>}
    

    return(
    <>
    <h1>{country.name}</h1>
    </>)
}
export default Countries