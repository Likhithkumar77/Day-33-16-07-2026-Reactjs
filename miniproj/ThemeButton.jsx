import { useContext } from "react";
import { ThemeContext } from "../miniproj/ThemeContext";

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Current Theme : {theme}
    </button>
  );
}

export default ThemeButton;