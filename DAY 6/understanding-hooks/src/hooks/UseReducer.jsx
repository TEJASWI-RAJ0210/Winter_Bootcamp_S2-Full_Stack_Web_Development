import { useReducer } from "react";

function counterReducer(count, action) {
  switch (action.type) {
    case "increment":
      return count + 1;
    case "decrement":
      return count - 1;
    case "reset":
      return 0;
    default:
      return count;
  }
}

function UseReducer() {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <div className="demo">
      <p className="demo-value">{count}</p>
      <p className="demo-note">Dispatch an action to update the reducer state.</p>
      <div className="button-row">
        <button onClick={() => dispatch({ type: "decrement" })}>−</button>
        <button onClick={() => dispatch({ type: "increment" })}>+</button>
        <button
          className="button-secondary"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default UseReducer;
