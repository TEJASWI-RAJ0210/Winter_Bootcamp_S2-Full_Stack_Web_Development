import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemePreview() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemePreview must be rendered inside ThemeProvider.");
  }

  return (
    <div className={`theme-preview theme-preview-${context.theme}`}>
      Shared theme: <strong>{context.theme}</strong>
    </div>
  );
}

export function UseContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("UseContext must be rendered inside ThemeProvider.");
  }

  return (
    <div className="demo">
      <p className="demo-note">
        A nested component reads the theme shared by its provider.
      </p>
      <ThemePreview />
      <button className="button-secondary" onClick={context.toggleTheme}>
        Toggle shared theme
      </button>
    </div>
  );
}

export default UseContext;
