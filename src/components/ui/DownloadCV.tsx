export const DownloadCV = () => {
  // URL de tu CV (puedes subir el PDF a tu repositorio o a Google Drive)
  // Opción 1: Guarda el PDF en la carpeta public/ y usa '/CV-Eduardo-Novoa.pdf'
  // Opción 2: Usa un enlace de Google Drive
  const cvUrl = '/CV-Eduardo-Novoa.pdf'; // Cambia por la ruta de tu CV

  return (
    <a
      href={cvUrl}
      download="CV-Eduardo-Novoa.pdf"
      className="inline-flex items-center gap-2 px-6 py-2.5 border border-gray-300 dark:border-gray-700 rounded-md text-sm font-medium hover:border-black dark:hover:border-white transition"
    >
      <i className="fas fa-download"></i>
      Descargar CV
    </a>
  );
};