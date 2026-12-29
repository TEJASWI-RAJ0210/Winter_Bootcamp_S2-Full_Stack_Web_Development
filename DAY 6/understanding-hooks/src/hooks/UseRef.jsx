import { useRef } from "react";

function UseRef() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current?.focus();
  }

  return (
    <div className="demo">
      <label className="input-label" htmlFor="ref-demo-input">
        Click the button to focus this input
      </label>
      <input
        className="text-input"
        id="ref-demo-input"
        ref={inputRef}
        type="text"
        placeholder="The input DOM element is stored in a ref"
      />
      <button onClick={focusInput}>Focus input</button>
      <p className="demo-note">
        Changing a ref does not trigger a re-render.
      </p>
    </div>
  );
}

export default UseRef;
