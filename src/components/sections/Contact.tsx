import { useState } from 'react';
import { socialLinks } from '../../data/social';
import { AnimatedSection } from '../ui/AnimatedSection';

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xqenrpep', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ nombre: '', email: '', mensaje: '' });
        // Ocultar el mensaje de éxito después de 5 segundos
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contacto" className="py-24 px-6">
      <div className="container-custom">
        <AnimatedSection direction="right">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Contacto
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              ¿Trabajamos juntos?
            </p>
          </div>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection direction="left" delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nombre</label>
                <input 
                  type="text" 
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-md focus:outline-none focus:border-black dark:focus:border-white transition bg-transparent"
                  required
                  disabled={status === 'loading'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-md focus:outline-none focus:border-black dark:focus:border-white transition bg-transparent"
                  required
                  disabled={status === 'loading'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mensaje</label>
                <textarea 
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-md focus:outline-none focus:border-black dark:focus:border-white transition bg-transparent resize-none"
                  required
                  disabled={status === 'loading'}
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-md text-sm font-medium hover:opacity-80 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Enviando...
                  </>
                ) : (
                  'Enviar mensaje'
                )}
              </button>

              {/* Mensaje de éxito */}
              {status === 'success' && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md text-green-700 dark:text-green-400 text-sm">
                  <i className="fas fa-check-circle mr-2"></i>
                  ¡Mensaje enviado con éxito! Te responderé pronto.
                </div>
              )}

              {/* Mensaje de error */}
              {status === 'error' && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-red-700 dark:text-red-400 text-sm">
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  Error al enviar. Por favor, intenta de nuevo o escríbeme directamente a eduardo.novoab@gmail.com
                </div>
              )}
            </form>
          </AnimatedSection>
          
          <AnimatedSection direction="right" delay={0.2}>
            <div>
              <h3 className="text-lg font-semibold mb-4">Información de contacto</h3>
              <div className="space-y-4">
                {socialLinks.map((link) => (
                  <a 
                    key={link.id}
                    href={link.url}
                    target={link.id === 'email' || link.id === 'phone' ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 text-gray-600 dark:text-gray-400 ${link.color} transition`}
                  >
                    <i className={`${link.icon} text-lg w-5`}></i>
                    <span>{link.username}</span>
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};