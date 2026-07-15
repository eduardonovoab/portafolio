import { motion } from 'framer-motion';
import { DownloadCV } from '../ui/DownloadCV';
import { GitHubStats } from '../ui/GitHubStats';

export const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-6 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-medium">
            Ingeniero en Informática
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Eduardo Andrés{' '}
          <span className="border-b-4 border-black dark:border-white pb-1">
            Novoa Barres
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Apasionado por crear soluciones escalables y bien diseñadas
        </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16"
      >
        <GitHubStats />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex justify-center gap-4 flex-wrap"
      >
        <a href="#proyectos" className="px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-md text-sm font-medium hover:opacity-80 transition">
          Ver proyectos
        </a>
        <a href="#contacto" className="px-6 py-2.5 border border-gray-300 dark:border-gray-700 rounded-md text-sm font-medium hover:border-black dark:hover:border-white transition">
          Contactar
        </a>
        <DownloadCV />
      </motion.div>
    </div>
    </section >
  );
};