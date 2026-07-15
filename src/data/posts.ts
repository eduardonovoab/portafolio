export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: number;
  tags: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Cómo optimizar el rendimiento de React',
    excerpt: 'Aprende las mejores prácticas para mejorar el rendimiento de tus aplicaciones React con memo, useCallback y lazy loading.',
    date: '2024-01-15',
    readTime: 5,
    tags: ['React', 'Performance', 'Optimización'],
    content: `# Cómo optimizar el rendimiento de React
  
## 1. useMemo y useCallback
Memoiza valores y funciones para evitar re-renderizados innecesarios.

## 2. React.memo
Evita que componentes se re-rendericen si sus props no cambiaron.

## 3. Lazy Loading
Carga componentes solo cuando son necesarios.

\`\`\`jsx
const Component = React.lazy(() => import('./Component'));
\`\`\`

## 4. Virtualización
Para listas largas, usa react-window o react-virtualized.`
  },
  {
    id: '2',
    title: 'TypeScript: Tips que debes conocer',
    excerpt: 'Mejora tu código TypeScript con estos tips avanzados que te harán más productivo.',
    date: '2024-02-10',
    readTime: 4,
    tags: ['TypeScript', 'Tips', 'Best Practices'],
    content: `# TypeScript: Tips que debes conocer

## 1. Utility Types
Partial, Pick, Omit, Record son tus aliados.

## 2. Type Guards
\`\`\`typescript
function isString(value: unknown): value is string {
  return typeof value === 'string';
}
\`\`\`

## 3. Const Assertions
\`\`\`typescript
const colors = ['red', 'green', 'blue'] as const;
// colors es de tipo readonly ['red', 'green', 'blue']
\`\`\``
  },
  {
    id: '3',
    title: 'Tailwind CSS vs CSS Modules',
    excerpt: 'Comparativa entre dos formas de estilizar tus aplicaciones React. ¿Cuál elegir?',
    date: '2024-03-05',
    readTime: 6,
    tags: ['CSS', 'Tailwind', 'React'],
    content: `# Tailwind CSS vs CSS Modules

## Ventajas de Tailwind
- Desarrollo más rápido
- Sin contexto de CSS
- Bundle más pequeño

## Ventajas de CSS Modules
- CSS puro
- Sin clases inline
- Más familiar para equipos tradicionales`
  }
];