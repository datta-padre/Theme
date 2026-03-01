import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

function App() {

  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);

    
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  return (
    <div className='bg-white items-center justify-center flex h-screen transition-all ease-in-out dark:bg-gray-900'>
      <button 
        className='rounded-full p-2 shadow-md shadow-purple-300 text-gray-600 dark:text-white dark:hover:text-white hover:text-purple-400 transition-all ease-in-in'
        onClick={toggleTheme}
      >
        {theme === 'light' ? <Sun/> : <Moon/>}
      </button>
    </div>
  )
}

export default App