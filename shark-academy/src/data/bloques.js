/*
 * Los 7 bloques de la Ruta Frontend, en orden. Los que aún no tienen lecciones muestran su «plan».
 * color: tema de colores.css · pieza: ilustración del catálogo.
 */
export const BLOQUES = [
  { id: 'terminal', titulo: 'Terminal y VS Code', color: 'azul', pieza: 'terminal', resumen: 'Muévete por tu ordenador con comandos y escribe código a toda velocidad.' },
  { id: 'git', titulo: 'Git y GitHub', color: 'coral', pieza: 'rama-git', resumen: 'Guarda tu trabajo por versiones, súbelo a la nube y colabora con ramas.' },
  { id: 'html', titulo: 'HTML', color: 'naranja', pieza: 'etiqueta-html', resumen: 'El esqueleto de toda web: etiquetas, contenido, semántica y formularios.' },
  {
    id: 'css',
    titulo: 'CSS',
    color: 'violeta',
    pieza: 'paleta-css',
    resumen: 'Dale color, forma y orden a tus páginas, también en el móvil.',
    plan: ['Selectores y cascada', 'Modelo de caja y medidas', 'Flexbox', 'Grid', 'Posiciones', 'Media queries', 'Transiciones', 'Proyecto: Café de altura'],
  },
  {
    id: 'javascript',
    titulo: 'JavaScript',
    color: 'rosa',
    pieza: 'llaves-js',
    resumen: 'La lógica de la web: datos, decisiones, funciones, el DOM y la asincronía.',
    plan: ['Variables y tipos', 'Operadores', 'Strings, arrays y objetos', 'Condicionales y bucles', 'Funciones y arrow functions', 'Métodos de arrays', 'Clases y Date', 'Spread y destructuring', 'El DOM y los eventos', 'Formularios con JS', 'Asincronía y fetch', 'localStorage y temporizadores', 'Proyecto: Cluedo'],
  },
  {
    id: 'react',
    titulo: 'React',
    color: 'menta',
    pieza: 'atomo',
    resumen: 'Construye interfaces con componentes, estado, efectos y rutas.',
    plan: ['Componentes y props', 'useState', 'useEffect', 'Formularios', 'useRef', 'useReducer', 'useContext', 'React Router', 'Tailwind', 'Proyecto final'],
  },
  {
    id: 'backend',
    titulo: 'Backend con Firebase',
    color: 'azul',
    pieza: 'base-datos',
    resumen: 'Guarda los datos de tus apps en la nube con Firebase y Firestore.',
    plan: ['Qué es un backend', 'Crear el proyecto en Firebase', 'Firestore: colecciones y documentos', 'Leer y escribir datos desde React'],
  },
];
