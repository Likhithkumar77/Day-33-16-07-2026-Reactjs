import { useReducer } from "react";
import { counterReducer, initialState } from "./CounterReducer";


function Counter(){

  const [state, dispatch] = useReducer(
    counterReducer,
    initialState
  );


  return (
    <div>

      <h2>
        Count: {state.count}
      </h2>


      <button
        onClick={() =>
          dispatch({type:"INCREMENT"})
        }>
        +
      </button>


      <button
        onClick={() =>
          dispatch({type:"DECREMENT"})
        }>
        -
      </button>


      <button
        onClick={() =>
          dispatch({type:"RESET"})
        }>
        Reset
      </button>


    </div>
  );
}


export default Counter;