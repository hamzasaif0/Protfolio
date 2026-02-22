import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const toggleDark = () => {
    setDark(!dark);
  };

  return (
    <nav className="flex justify-between items-center px-6 md:px-10 py-5 bg-white shadow-md dark:bg-slate-800 transition-colors duration-500">
     
      <h1 className="text-2xl font-bold text-blue-800 dark:text-cyan-400 transition-colors duration-500">
        Hamza Saif
      </h1>

      <div className="flex gap-6 font-medium">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">Home</Link>
        <Link to="/about" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">About</Link>
        <Link to="/projects" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">Projects</Link>
        <Link to="/skills" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">Skills</Link>
        <Link to="/experience" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">Experience</Link>
        <Link to="/contact" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">Contact</Link>
      </div>

      <button
        onClick={toggleDark}
        className="bg-blue-700 text-white px-4 py-1 rounded-lg hover:bg-blue-600 dark:bg-cyan-400 dark:text-slate-900 dark:hover:bg-cyan-300 transition-colors duration-300"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;