import { useEffect, useState } from "react"

import Card from "../../components/Card/Card"
import { Link } from "react-router-dom"
function Home () {
const [lander, setLander] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(false)

    useEffect(
        () => {
        async function getData () {
            try {
            const res = await fetch("https://countries.dev/region/oceania");
            
            if(!res.ok) {throw new Error("Failed to fetch data")}
            
            const data = await res.json();
            setLander(data);
        }
        catch (error) {setError(error.message)}

        finally {setLoading(false)}
            
        }
        getData();
        }, []
    )

    if (loading) {return <p>Laddar...</p> }

    if (error) {return <p>{error}</p>}
    
    
    return (
        <>
        <h1 style={{textAlign: "center"}}>Välkommen till (webbsidans namn) </h1>
        <section >
        {lander.map(item => (
            <Link key={item.alpha3Code} to={`/land/${item.alpha3Code}`} >
            <Card lander={item} />
            </Link>
            ))}
            </section>

        </>
    )
}
export default Home