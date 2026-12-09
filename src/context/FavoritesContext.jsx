import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

function FavoritesProvider({ children }) {
    // Definiera variabeln favorites som har värdet av en tom array
    // och om det finns något i local storage så hämtar den det och lägger in det som värde.
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    });

    // Körs första gången appen laddas och varje gång värdet på favorites ändras
    // den lägger in värdet på favorites i local storage.
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);


    // Lägg till i favoriter
    function addFavorite(country) {
        // Värdet på favorites hämtas och används som föregående värde prev
        setFavorites((prev) => {
            // Sedan går den igenom alla element och kollar om id är detsamma
            if (prev.some((item) => item.alpha3Code === country.alpha3Code)) {
                // Om det är detsamma gör den ingenting, men om det inte är detsamma
                return prev;
            }
            // så lägger den till det nya värdet country till det föregående värdet prev i favorites.
            return [...prev, country];
        });
    }

    // Ta bort från favoriter
    function removeFavorite(id) {
        // Den kopierar den föregående arrayen favorites prev
        // och kollar om alpha3Code inte är lika med id.
        // Sedan skapar den en ny kopia utan det elementet och lägger in det nya värdet i favorites.
        setFavorites((prev) => prev.filter((item) => item.alpha3Code !== id));
    }

    // Finns i favoriter?
    function isFavorite(id) {
        // Den kollar om värdet på alpha3Code är lika med id.
        // Om det är lika betyder det true genom metoden some.
        return favorites.some((item) => item.alpha3Code === id);
    }


    return (
        // Skicka vidare alla barn som omsluts av FavoritesContext
        // vilket är namnet på vår context, så att alla automatiskt får tillgång till värdena
        // favorites, addFavorite, removeFavorite och isFavorite.
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider


