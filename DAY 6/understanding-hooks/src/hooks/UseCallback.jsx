import { memo, useCallback, useState } from "react";

const MemoizedButton = memo(function MemoizedButton({ onIncrement }) {
  return <button onClick={onIncrement}>Increment from child</button>;
});

function UseCallback() {
  const [count, setCount] = useState(0);
  const [parentUpdates, setParentUpdates] = useState(0);
  const increment = useCallback(() => {
    setCount((currentCount) => currentCount + 1);
  }, []);

  return (
    <div className="demo">
      <p className="demo-value">{count}</p>
      <p className="demo-note">
        Parent-only updates: <strong>{parentUpdates}</strong>
      </p>
      <div className="button-row">
        <MemoizedButton onIncrement={increment} />
        <button
          className="button-secondary"
          onClick={() => setParentUpdates((updates) => updates + 1)}
        >
          Re-render parent
        </button>
      </div>
      <p className="demo-note">
        The memoized child receives the same callback when the parent updates.
      </p>
    </div>
  );
}

export default UseCallback;
