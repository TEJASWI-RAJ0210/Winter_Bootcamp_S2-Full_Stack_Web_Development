import UseCallback from "./hooks/UseCallback";
import { ThemeProvider, UseContext } from "./hooks/UseContext";
import UseEffect from "./hooks/UseEffect";
import UseMemo from "./hooks/UseMemo";
import UseReducer from "./hooks/UseReducer";
import UseRef from "./hooks/UseRef";
import UseState from "./hooks/UseState";
import CustomHookExample from "./hooks/CustomHookExample.jsx";
import "./App.css";

const examples = [
  {
    number: "01",
    name: "useState",
    description: "Store a value that changes over time and re-renders the UI.",
    Component: UseState,
  },
  {
    number: "02",
    name: "useEffect",
    description: "Synchronize a component with something outside React.",
    Component: UseEffect,
  },
  {
    number: "03",
    name: "useRef",
    description: "Remember a value without triggering a re-render.",
    Component: UseRef,
  },
  {
    number: "04",
    name: "useContext",
    description: "Read shared information from a parent provider.",
    Component: UseContext,
  },
  {
    number: "05",
    name: "useMemo",
    description: "Cache a calculated value until its dependencies change.",
    Component: UseMemo,
  },
  {
    number: "06",
    name: "useCallback",
    description: "Cache a function reference between renders.",
    Component: UseCallback,
  },
  {
    number: "07",
    name: "useReducer",
    description: "Update state with actions handled by a reducer.",
    Component: UseReducer,
  },
  {
    number: "08",
    name: "Custom hook",
    description: "Extract reusable stateful logic into a function.",
    Component: CustomHookExample,
  },
];

function App() {
  return (
    <ThemeProvider>
      <main className="app-shell">
        <header className="page-header">
          <p className="eyebrow">React fundamentals</p>
          <h1>Hooks, in action.</h1>
          <p className="intro">
            Try each example to see how React hooks help components remember,
            synchronize, and interact.
          </p>
        </header>

        <section className="examples" aria-label="Interactive hook examples">
          {examples.map(({ number, name, description, Component }) => (
            <article className="example-card" key={name}>
              <div className="card-heading">
                <span className="example-number">{number}</span>
                <div>
                  <h2>{name}</h2>
                  <p className="card-description">{description}</p>
                </div>
              </div>
              <Component />
            </article>
          ))}
        </section>
      </main>
    </ThemeProvider>
  );
}

export default App;
