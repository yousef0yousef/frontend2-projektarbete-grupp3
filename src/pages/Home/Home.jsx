import { useEffect, useState } from "react"
import "./style.module.css"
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

    if (loading) {return <p>laddar...</p> }
    
    if (error) {return <p>{error}</p>}
    console.log(lander)
    
    return (
        <>
        {lander.map(item => <p>{item.name}</p>)}

        </>
    )
}
export default Home