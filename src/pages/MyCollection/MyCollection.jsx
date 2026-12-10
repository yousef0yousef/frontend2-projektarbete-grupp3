import {useContext  } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../../context/FavoritesContext";
import Card from "../../components/Card/Card";

function MyCollection() {
    const { favorites } = useContext(FavoritesContext);

    if (favorites.length === 0) {
        return (
            <>
                <h1>Min samling</h1>
                <p>Du har inga favoriter än</p>
                <Link to="/">Gå till Hem</Link>
            </>
        )
    }

    return(
    <>
        <h1>Min samling</h1>
            <section>
                {favorites.map((fav) => (
                    <Card
                        key={fav.alpha3Code}
                        name={fav.name}
                        flag={fav.flag ?? fav.flags?.png}
                        alphaCode={fav.alpha3Code}
                    />
                ))}
            </section>
    </>)
}
export default MyCollection