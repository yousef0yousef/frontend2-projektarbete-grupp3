import { useContext } from "react";
import style from "./Theme.module.css"
import { ThemeContext } from "../../context/ThemeContext.";

export default function Theme () {

    const { lightIcon, darkIcon, theme, toggleTheme } = useContext(ThemeContext)
    return (
     
        <button onClick={toggleTheme} className={style.theme}>
            {theme === "light" ? darkIcon : lightIcon}
        </button>
     
    )
}