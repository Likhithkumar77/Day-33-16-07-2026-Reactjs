import {useContext} from "react";
import {ThemeContext} from "./ThemeContext";


function Header(){
const {theme,toggleTheme} = useContext(ThemeContext);
return (
 <header>
 <h2>Theme: {theme}</h2>
 <button onClick={toggleTheme}> Change Theme </button>
 </header>
);

}

export default Header;