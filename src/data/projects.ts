import { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Reservas de Cancha',
    description: 'Sistema completo de agendamiento y gestión de reservas de canchas deportivas. Permite a los usuarios elegir horarios disponibles y gestionar reservas en tiempo real de forma rápida y sencilla.',
    icon: 'fa-solid fa-calendar-days',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/eduardonovoab/Reservas_de_cancha',
    demoUrl: 'https://reservas-de-cancha-seven.vercel.app/',
    year: 2024,
    featured: true
  },
  {
    id: '2',
    title: 'Ventas Iglesia',
    description: 'Plataforma administrativa diseñada para la gestión de ingresos, ventas, donaciones e inventario para comunidades religiosas, facilitando la transparencia y la contabilidad interna.',
    icon: 'fa-solid fa-church',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/eduardonovoab/Ventas-Iglesia',
    demoUrl: 'https://ventas-iglesia.vercel.app/login',
    year: 2024,
    featured: true
  },
  {
    id: '3',
    title: 'Barbería App',
    description: 'Aplicación para barberías que permite agendar turnos interactivos, seleccionar profesionales y servicios preferidos, y administrar el flujo de clientes diario de manera automatizada.',
    icon: 'fa-solid fa-scissors',
    techStack: ['Next.js', 'React', 'Supabase', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/eduardonovoab/barbero-app',
    demoUrl: 'https://barbero-app-alpha.vercel.app/',
    year: 2024,
    featured: true
  },
  {
    id: '4',
    title: 'Urban Drip',
    description: 'E-commerce especializado en moda urbana. Cuenta con catálogo interactivo de productos, carrito de compras dinámico, filtros de tallas y checkout responsivo.',
    icon: 'fa-solid fa-shirt',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    githubUrl: 'https://github.com/eduardonovoab/urban-drip',
    year: 2024,
    featured: true
  }
];