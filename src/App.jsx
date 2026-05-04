import ThemeToggle from "./components/ThemeToggle";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <h1>React Theme Switcher</h1>
      <p>Current Theme: {theme}</p>

      <ThemeToggle />

      <div className="card">
        <h2>Hello Developer 🚀</h2>
        <p>Switch themes and save preference.</p>
      </div>
    </div>
  );
}

export default App;