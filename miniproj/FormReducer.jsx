export const initialState = {
  name: "",
  age: "",
};

export function formReducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return {
        ...state,
        name: action.payload,
      };

    case "SET_AGE":
      return {
        ...state,
        age: action.payload,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}