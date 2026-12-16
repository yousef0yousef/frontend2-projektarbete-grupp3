<<<<<<< HEAD
import { NavLink, Outlet } from "react-router-dom";
import style from "./Layout.module.css";
import { useFavorites } from "../../context/FavoritesContext";

function Layout() {
    const { favorites } = useFavorites();
=======
import {  NavLink, Outlet } from "react-router-dom"
import style from "./Layout.module.css"
import Theme from "../Theme/Theme"
function Layout () {
>>>>>>> main


    return (
        <>
<<<<<<< HEAD
            <header className={style.header}>
                <nav className={style.navbar}>
                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)} to="/">Hem</NavLink>
                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)}  to="/sok">Sök</NavLink>

                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)} to="/samling">Min Samling ({favorites.length})
                    </NavLink>
                </nav>
            </header>
            <main className={style.main}>
=======
        <header className={style.header}>
            <nav className={style.navbar}>
                <ul className={style.link_list}>

                <li className={style.link_item}>
                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)} to="/">Hem</NavLink>
                </li>
                <li className={style.link_item}>
                    
                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)}  to="/sok">Sök</NavLink>
                </li>
                <li className={style.link_item}>
                    
                    <NavLink className={({isActive}) => (isActive ? `${style.link} ${style.active}` : style.link)} to="/samling">Min Samling</NavLink>
                </li>
                </ul>
                <Theme />
                
            </nav>
        </header>
        <main className={style.main}>
>>>>>>> main
            <Outlet />
        </main>
        <footer className={style.footer}>
            <div className={style.footer_description}>
                <h2>Utforska Oceanien</h2>
                <p>Upptäck länderna i Oceanien, utforska deras information och spara dina favoriter.</p>
            </div>
        <div className={style.footer_links}>    
            <NavLink className={style.link} to="/">Hem</NavLink>
            <NavLink className={style.link} to="/sok">Sök</NavLink>
            <NavLink className={style.link} to="/samling">Min Samling</NavLink>
        </div>

        <div className={style.footer_end}>
            <p>&copy; 2026</p>

        </div></footer>
        </>
    );
}

export default Layout;
