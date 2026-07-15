import { SocialLink } from '../types';

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    platform: 'GitHub',
    url: 'https://github.com/eduardonovoab',
    icon: 'fa-brands fa-github',
    color: 'hover:text-black dark:hover:text-white',
    username: '@eduardonovoab'
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/eduardonovoab',
    icon: 'fa-brands fa-linkedin',
    color: 'hover:text-blue-600',
    username: 'Eduardo Novoa'
  },
  {
    id: 'whatsapp', 
    platform: 'WhatsApp',
    url: 'https://wa.me/56951831143?text=Hola%20Eduardo%2C%20vi%20tu%20portafolio%20y%20me%20gustaría%20contactarte',
    icon: 'fa-brands fa-whatsapp',
    color: 'hover:text-green-500',
    username: '+56 9 5183 1143'
  },
  {
    id: 'email',
    platform: 'Email',
    url: 'mailto:eduardo.novoab@gmail.com',
    icon: 'fa-solid fa-envelope',
    color: 'hover:text-red-500',
    username: 'eduardo.novoab@gmail.com'
  },
  {
    id: 'phone',
    platform: 'Teléfono',
    url: 'tel:+56951831143',
    icon: 'fa-solid fa-phone',
    color: 'hover:text-green-500',
    username: '+56 9 5183 1143'
  }
];