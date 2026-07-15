export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-100 dark:border-gray-900">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
          <p>© {new Date().getFullYear()} Eduardo Novoa - Ingeniero en Informática</p>
          <div className="flex gap-6">
            <a href="#inicio" className="hover:text-black dark:hover:text-white transition">Inicio</a>
            <a href="#proyectos" className="hover:text-black dark:hover:text-white transition">Proyectos</a>
            <a href="#contacto" className="hover:text-black dark:hover:text-white transition">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
};