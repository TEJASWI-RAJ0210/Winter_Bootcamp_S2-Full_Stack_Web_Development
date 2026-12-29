import useToggle from "./useToggle.js";

function CustomHookExample() {
  const [isOn, toggle] = useToggle();

  return (
    <div className="demo">
      <p className="demo-value">{isOn ? "On" : "Off"}</p>
      <p className="demo-note">
        The reusable <code>useToggle</code> hook owns this toggle logic.
      </p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default CustomHookExample;
