import { useEffect, useState } from "react";

function UseEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Effect demo: ${count}`;

    return () => {
      document.title = previousTitle;
    };
  }, [count]);

  return (
    <div className="demo">
      <p className="demo-value">{count}</p>
      <p className="demo-note">
        The browser tab title syncs with this value: <strong>Effect demo: {count}</strong>
      </p>
      <div className="button-row">
        <button onClick={() => setCount((currentCount) => currentCount + 1)}>
          Update title
        </button>
        <button className="button-secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default UseEffect;
