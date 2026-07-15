import { useTheme } from '../../hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
      aria-label="Cambiar tema"
    >
      {theme === 'light' ? (
        <i className="fas fa-moon text-gray-700"></i>
      ) : (
        <i className="fas fa-sun text-yellow-400"></i>
      )}
    </button>
  );
};