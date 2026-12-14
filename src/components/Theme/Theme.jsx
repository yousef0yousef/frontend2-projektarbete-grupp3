import { useEffect, useState } from "react";
import style from "./Theme.module.css"

export default function Theme () {

    return (
     
        <button onClick={toggleTheme} className={style.theme}>
            {theme === "light" ? darkIcon : lightIcon}
        </button>
     
    )
}