import { useEffect, useState } from "react"
import "./style.module.css"
function Home () {
const [lander, setLander] = useState(null)
const [loading, setLoading] = useState(true)


    useEffect(
        () => {
        async function getData () {
            const res = await fetch("https://countries.dev/region/oceania");
            const data = await res.json();
            setLander(data);
            setLoading(false)
        }
        getData();
        }, []
    )

    if (loading) {return <p>laddar...</p> }
    console.log(lander)
    
    return (
        <>
        {lander.map(item => <p>{item.name}</p>)}

        </>
    )
}
export default Home