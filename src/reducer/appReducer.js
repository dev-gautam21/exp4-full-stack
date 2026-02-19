export const initialState = {
  theme: "light",
  favorites: []
};

export function appReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light"
      };

    case "ADD_FAVORITE":
      return {
        ...state,
        favorites: [...state.favorites, action.payload]
      };

    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter(f => f !== action.payload)
      };

    default:
      return state;
  }
}
