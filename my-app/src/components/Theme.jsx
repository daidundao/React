import { use, useState } from "react";

export default function Theme({theme,themeSet}){

    function ChangeTheme(){

        if (theme==="black"){
            themeSet("white")
        }else if(theme==="white"){
            themeSet("black")
        }
    }


    return(
        <button onClick={ChangeTheme}>Theme</button>

    )
}