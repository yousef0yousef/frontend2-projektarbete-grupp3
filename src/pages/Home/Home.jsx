import { useEffect, useState } from "react"

import Card from "../../components/Card/Card"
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
    
    
    return (
        <>
        {lander.map(item => <section ><Card lander={item} key={item.area}/></section>)}

        </>
    )
}
export default Home