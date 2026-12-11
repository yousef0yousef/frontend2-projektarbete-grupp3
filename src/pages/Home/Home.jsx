import { useEffect, useState } from "react"
import style from "./Home.module.css"
import Card from "../../components/Card/Card"
function Home () {
const [countries, setCountries] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(false)

    useEffect(
        () => {
        async function getData () {
            try {
            const res = await fetch("https://countries.dev/region/oceania");
            
            if(!res.ok) {throw new Error("Något gick fel vid hämtning av länder.")}
            
            const data = await res.json();
            setCountries(data);
        }
        catch (error) {setError(error.message)}

        finally {setLoading(false)}
            
        }
        getData();
        }, []
    )

    if (loading) {return <p className={style.loading}>Laddar...</p> }

    if (error) {return <p className={style.error}>{error}</p>}
    
    
    return (
        <>
        <h1 className={style.title}>Välkommen till Oceania Atlas </h1>
        <section className={style.card_container}>
        {countries.map(item => (
            <Card key={item.alpha3Code} name={item.name} flag={item.flags.png} alphaCode={item.alpha3Code} />
            ))}
            </section>

        </>
    )
}
export default Home