import { createContext, useContext, useState, useEffect } from "react";
// Skapar en context som gör att olika komponenter kan använda favoriterna.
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

    // Kontrollerar om två objekt tillhör samma land.
    // Vi använder både alpha2Code och alpha3Code.
    function isSameCountry(a, b) {
        return (
            (a.alpha2Code && b.alpha2Code &&
                a.alpha2Code === b.alpha2Code) ||
            (a.alpha3Code && b.alpha3Code &&
                a.alpha3Code === b.alpha3Code)
        );
    }

    // Lägg till i favoriter.
    function addFavorite(country) {
        // Värdet på favorites hämtas och används som föregående värde prev.
        setFavorites((prev) => {
            // Kontrollerar om landet redan finns i favoriter. Om ja ta bort den
            if (prev.some((item) => isSameCountry(item, country))) {
                return prev.filter((item) => !isSameCountry(item, country));
            }

            // Lägger till det nya landet i favorites.
            return [...prev, country];
        });
    }

    ////////////// KAN RADERAS; BÅDA FUNKTOINER KÖRS I addFavorite #######################

    // Ta bort från favoriter.
    function removeFavorite(id) {
        // Skapar en ny array utan landet som har detta ID.
       setFavorites((prev) => prev.filter((item) => item.alpha3Code !== id));
    }
    // Lägger till eller tar bort ett land beroende på om det redan är favorit.
    function toggleFavorite(country) {
        setFavorites((prev) => {
            const alreadyFavorite = prev.some((item) =>
                isSameCountry(item, country)
            );

            if (alreadyFavorite) {
                return prev.filter((item) => !isSameCountry(item, country));
            }

            return [...prev, country];
        });
    }
/////////////////////// STOP RADERING #############################
    // Finns i favoriter?
    function isFavorite(id) {
        // Kontrollerar om landets alpha2Code eller alpha3Code är samma som id.
        return favorites.some(
            (item) =>
                item.alpha2Code === id || item.alpha3Code === id
        );
    }


    return (
        // Skickar vidare alla barn som omsluts av FavoritesContext.
        // Alla komponenter får tillgång till favorites och funktionerna.
        <FavoritesContext.Provider
            value={{
                favorites,
                addFavorite,
                removeFavorite,
                isFavorite,
                toggleFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

// Gör det enklare för komponenter att använda FavoritesContext.
export function useFavorites() {
    return useContext(FavoritesContext);
}

export default FavoritesProvider;
