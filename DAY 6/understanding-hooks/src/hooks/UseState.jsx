import { useState } from "react";

function UseState() {
  const [count, setCount] = useState(0);

  return (
    <div className="demo">
      <p className="demo-value">{count}</p>
      <p className="demo-note">The value updates and re-renders this component.</p>
      <div className="button-row">
        <button onClick={() => setCount((currentCount) => currentCount + 1)}>
          Increment
        </button>
        <button className="button-secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default UseState;
