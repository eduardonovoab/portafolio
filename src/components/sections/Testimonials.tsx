import { useState, useEffect } from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Juan Pérez",
    position: "CTO",
    company: "TechSolutions",
    text: "Eduardo es un ingeniero excepcional. Su capacidad para resolver problemas complejos y su dedicación al código limpio son impresionantes.",
    avatar: "https://ui-avatars.com/api/?name=Juan+Perez&background=0D8F81&color=fff"
  },
  {
    id: 2,
    name: "María González",
    position: "Tech Lead",
    company: "Innovatech",
    text: "Trabajar con Eduardo fue un placer. Siempre va más allá de lo esperado y aporta soluciones innovadoras.",
    avatar: "https://ui-avatars.com/api/?name=Maria+Gonzalez&background=6B46C1&color=fff"
  },
  {
    id: 3,
    name: "Carlos López",
    position: "Product Manager",
    company: "StartupHub",
    text: "Excelente comunicador y gran desarrollador. Eduardo entiende las necesidades del negocio y las traduce en código de calidad.",
    avatar: "https://ui-avatars.com/api/?name=Carlos+Lopez&background=DC2626&color=fff"
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 px-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container-custom">
        <AnimatedSection direction="left">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Lo que dicen de mí
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Testimonios de compañeros y líderes con los que he trabajado
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <i className="fas fa-quote-left text-4xl text-blue-400 opacity-50 mb-4 block"></i>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            <div className="flex items-center gap-4">
              <img 
                src={testimonials[currentIndex].avatar} 
                alt={testimonials[currentIndex].name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h4 className="font-semibold">{testimonials[currentIndex].name}</h4>
                <p className="text-sm text-gray-500">
                  {testimonials[currentIndex].position} en {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </div>

          {/* Controles */}
          <div className="flex justify-center gap-4 mt-6">
            <button onClick={prev} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition ${
                    idx === currentIndex ? 'bg-blue-500 w-4' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};