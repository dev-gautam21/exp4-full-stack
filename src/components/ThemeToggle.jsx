import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function ThemeToggle() {
  const { dispatch } = useContext(AppContext);

  return (
    <button
      className="btn btn-secondary"
      onClick={() => dispatch({ type: "TOGGLE_THEME" })}
    >
      Toggle Theme
    </button>
  );
}

export default ThemeToggle;
