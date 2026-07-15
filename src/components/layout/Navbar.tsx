import { useState, useEffect } from 'react';
import { ThemeToggle } from '../ui/ThemeToggle';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800' : 'bg-transparent'
    }`}>
      <div className="container-custom py-4 flex justify-between items-center">
        <a href="#inicio" className="text-lg font-medium tracking-tight">
          Eduardo Novoa
        </a>
        <div className="flex gap-6 items-center">
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#sobre-mi" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Sobre Mí</a>
            <a href="#experiencia" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Experiencia</a>
            <a href="#proyectos" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Proyectos</a>
            <a href="#blog" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Blog</a>
            <a href="#contacto" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Contacto</a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};