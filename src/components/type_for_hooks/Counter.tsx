import { useReducer } from "react";
type CounterState = {
  count: number;
};

// type CounterAction = {
//   type: "increase" | "decrease" | "reset";
//   payload: number;
// };

// Discriminated Union
type UpdateAction = {
  type: "increase" | "decrease";
  payload: number;
};

type ResetAction = {
  type: "reset";
};

type CounterAction = UpdateAction | ResetAction;

const initialState = { count: 0 };
const reducer = (state: CounterState, action: CounterAction) => {
  switch (action.type) {
    case "increase":
      return { count: state.count + action.payload };

    case "decrease":
      if (state.count == 0) {
        return initialState;
      }
      return { count: state.count - action.payload };

    case "reset":
      return initialState;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <h1>{state?.count}</h1>
      <button onClick={() => dispatch({ type: "increase", payload: 1 })}>
        Increase
      </button>
      <button onClick={() => dispatch({ type: "decrease", payload: 1 })}>
        Decrease
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </>
  );
};

export default Counter;
