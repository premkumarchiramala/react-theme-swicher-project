import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const themes = ["light", "dark", "blue"];

  return (
    <div className="theme-buttons">
      {themes.map((item) => (
        <button
          key={item}
          onClick={() => setTheme(item)}
          className={theme === item ? "active" : ""}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;