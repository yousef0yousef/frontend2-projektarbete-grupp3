Grupp 3

# Inledning
Vi valde att använda länder API:et (`https://countries.dev`). Webbplatsen kommer visa alla länder som är i oceania regionet och när man klickar på knappen "visa mer info" kommer en ny sida öppnas som kommer visa information om landet. Man kan söka genom vår "sök" webbsidan och lägga till favorit länder till sin samling och kan se de i min-samling webbsidan

# Starta Projektet
Först ska du klona vår repo. Sen i terminalen ska du köra npm install och sist kör npm run dev. URL länken du får ska du kopiera och klistra in i din webbläsare 

# Utvecklare
- Bojan Roll 1 (Översikt) - github namn: Jeri-JeriJeri
- Sam Roll 2 (Detaljvy) - github namn: sam-93-gif
- Yousef Roll 3 (Sök) - github namn: yousef0yousef
- Elliot Roll 4 (Min samling) - github namn: elliot625

# Kontraktet
- Card ska ta emot 3 props: name (item.name), flag (item.flags.png) och alphaCode (item.alpha3Code)
- Favoriter hanteras med FavoritesContext (localstorage) och innehåller: favorites, addFavorite och isFavorite.

# Krav (G och VG)

## Roll 1: Översikt (Bojan)
Uppfyllda krav:

G: 
- Startsidan hämtar en lista från API:et med useEffect och fetch och visar den med Card-komponenten.
- Bygger Card-komponenten enligt kontraktet, så att de andra rollerna kan använda den.
- Ett klick på ett kort leder till detaljvyn för objektet.
- En Header med navigering (NavLink) till alla sidor i appen, där den aktiva sidan syns.

VG:
- Mörkt läge med en egen ThemeContext och provider. Användaren växlar läge i Headern och hela appen byter tema.
- Valt tema sparas i localStorage och finns kvar efter omladdning.


## Roll 2: Detaljvy (Sam)
G-krav:
- Gjort en sida som visar information om ett land.
- Hämtar information från API:et.
- Visar landets namn, flagga, huvudstad och befolkning.
- Lagt till en tillbaka-knapp.
- Lagt till en favoritknapp.

VG-krav:
- Man kan lägga till och ta bort länder som favoriter.
- Favoriterna sparas så att de finns kvar när man laddar om sidan.
- Favoriterna visas i Min samling.



## Roll 3: Sök (Yousef)
- Sökformulär med kontrollerat inputfält (value och onChange i state).
- Hämtar länder från `https://countries.dev/region/oceania` och visar laddningsmeddelande och felmeddelande.
- Visar ett tydligt meddelande om sökfältet är tomt.
- Visar ett meddelande om inga träffar hittas.
- Visar sökresultaten med den gemensamma 'Card' komponenten.

VG:
- Sparar de 5 senaste sökningarna i localstorage (recentSavedSearches) och visar dem som klickbara knappar för att söka igen.
- Korten i sökresultatet använder FavoritesContext via AddFavoriteButton så att man ser vilka länder som är favoriter och kan lägga till eller ta bort dem direkt.

## Roll 4: Min samling (Elliot)

(G):

- Sidan visar användarens favoriter med Card-komponenten.
- Visar ett tomt läge med meddelandet "Du har inga favoriter än" och en länk till översikten.
- Användaren kan skriva en egen anteckning och ge ett betyg mellan 1–5 till en favorit.
- Formuläret har validering av obligatoriska fält med tydliga felmeddelanden.
- Favoriterna hämtas från FavoritesContext med useContext.

(VG):
- Anteckningar och betyg sparas i state, men inte i localStorage.



