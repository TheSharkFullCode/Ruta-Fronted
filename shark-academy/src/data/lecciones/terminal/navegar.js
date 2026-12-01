/* Lección: moverte por la terminal (pwd, ls, cd, rutas, Tab y flechas). */
export default {
  id: 'terminal-navegar',
  bloque: 'terminal',
  titulo: 'Moverte por la terminal',
  pieza: 'terminal',
  objetivo: 'Saber dónde estás, ver qué hay y moverte entre carpetas sin usar el ratón.',
  teoria: [
    {
      concepto: 'Qué es la terminal',
      texto: [
        'La terminal es una ventana donde hablas con tu ordenador **escribiendo órdenes** en lugar de hacer clic. Cada orden se llama **comando**: lo escribes, pulsas Intro y el ordenador responde con texto.',
        'Todo programador la usa a diario: para crear proyectos (`npm create vite@latest`), arrancarlos (`npm run dev`) y guardar su trabajo con Git. Es más rápida que el ratón y funciona igual en cualquier ordenador.',
      ],
      puntos: [
        'En Windows usas **PowerShell** o la terminal integrada de VS Code (Ctrl + ñ).',
        'En Mac y Linux se llama **Terminal**.',
        'La línea donde escribes se llama **prompt**: te enseña en qué carpeta estás.',
      ],
    },
    {
      concepto: 'Dónde estoy: pwd y ls',
      texto: [
        'La terminal siempre está **dentro de una carpeta**, igual que el explorador de archivos. Dos comandos te orientan:',
      ],
      puntos: [
        '`pwd` (*print working directory*): te dice la ruta completa de la carpeta en la que estás.',
        '`ls` (*list*): te enseña los archivos y carpetas que hay dentro.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'pwd\n# C:\\Users\\agedj\n\nls\n# Desktop  Documents  Downloads  OneDrive' },
    },
    {
      concepto: 'Moverse: cd y las rutas',
      texto: [
        '`cd` (*change directory*) te mete en otra carpeta. Detrás le pones una **ruta**: el camino hasta esa carpeta.',
        'Una ruta **relativa** parte de donde estás (`cd Desktop`). Una ruta **absoluta** empieza desde la raíz del disco (`cd C:\\Users\\agedj\\Desktop`) y funciona estés donde estés.',
      ],
      puntos: [
        '`cd ..` sube a la carpeta de arriba (la «madre»). `cd ../..` sube dos.',
        '`cd ~` te lleva a tu carpeta de usuario, la casa de la terminal.',
        'Si el nombre tiene espacios, va entre comillas: `cd "Gamma tech"`.',
      ],
    },
    {
      concepto: 'Trucos que ahorran tiempo',
      texto: [
        'Nadie escribe rutas largas letra a letra. Estos trucos los usan todos los profesionales:',
      ],
      puntos: [
        '**Tab** completa el nombre: escribe `cd Desk` y pulsa Tab.',
        '**Flecha ↑** recupera los comandos anteriores para no repetirlos.',
        '`clear` (o `cls` en Windows) limpia la pantalla.',
        '**Ctrl + C** corta un programa que se ha quedado en marcha, como `npm run dev`.',
      ],
    },
  ],
  ejemplo: {
    titulo: 'Llegar a tu carpeta de proyectos',
    texto: 'Partimos de la carpeta de usuario y llegamos a la carpeta de proyectos de React. Fíjate en que cada `cd` baja un nivel y `pwd` confirma dónde estás.',
    codigo: {
      lenguaje: 'bash',
      contenido: 'pwd\n# C:\\Users\\agedj\n\ncd OneDrive\ncd Escritorio\ncd "Gamma tech"\nls\n# PROYECTOS REACT-PORTAFOLIOS\n\ncd "PROYECTOS REACT-PORTAFOLIOS"\npwd\n# C:\\Users\\agedj\\OneDrive\\Escritorio\\Gamma tech\\PROYECTOS REACT-PORTAFOLIOS\n\ncd ..\n# vuelves a Gamma tech',
    },
    explicacion: [
      'Con `pwd` confirmas el punto de partida.',
      'Cada `cd` entra en una carpeta que existe donde estás; `ls` te ayuda a ver el nombre exacto.',
      '`"Gamma tech"` va entre comillas porque tiene un espacio.',
      '`cd ..` deshace el último paso y sube un nivel.',
    ],
  },
  demo: {
    tipo: 'terminal',
    titulo: 'Terminal de práctica',
    instrucciones: 'Escribe los comandos y pulsa Intro. Cumple las misiones de una en una.',
    rutaInicial: '~',
    misiones: [
      { pide: 'Averigua dónde estás', comando: 'pwd' },
      { pide: 'Mira qué carpetas hay aquí', comando: 'ls' },
      { pide: 'Entra en la carpeta Desktop', comando: 'cd Desktop' },
      { pide: 'Vuelve a la carpeta de arriba', comando: 'cd ..' },
    ],
    respuestas: {
      pwd: '/Users/oscar',
      ls: 'Desktop   Documents   Downloads   Music',
      'cd desktop': { salida: '', ruta: '~/Desktop' },
      'cd ..': { salida: '', ruta: '~' },
      'cd ~': { salida: '', ruta: '~' },
    },
  },
  ejercicios: [
    {
      id: 'terminal-navegar-1',
      tipo: 'practica',
      titulo: 'Orientarte en tu ordenador',
      enunciado: 'Abre la terminal y descubre dónde empieza y qué tiene tu carpeta de usuario.',
      pasos: [
        'Abre PowerShell (tecla Windows y escribe «PowerShell»).',
        'Escribe `pwd` y apunta la ruta que te sale.',
        'Escribe `ls` y cuenta cuántas carpetas tienes.',
        'Limpia la pantalla con `cls`.',
      ],
      pista: 'Si `ls` muestra mucho texto, fíjate solo en la columna **Name**.',
      solucion: { lenguaje: 'bash', contenido: 'pwd\nls\ncls' },
    },
    {
      id: 'terminal-navegar-2',
      tipo: 'practica',
      titulo: 'Ir y volver',
      enunciado: 'Llega a tu Escritorio con `cd` y vuelve a tu carpeta de usuario de dos formas distintas.',
      pasos: [
        'Desde tu carpeta de usuario, entra en `OneDrive` y luego en `Escritorio`.',
        'Comprueba con `pwd` que estás en el Escritorio.',
        'Vuelve con `cd ..` dos veces.',
        'Entra otra vez al Escritorio y ahora vuelve de golpe con `cd ~`.',
      ],
      pista: 'Usa Tab para completar los nombres: escribe `cd One` y pulsa Tab.',
      solucion: { lenguaje: 'bash', contenido: 'cd OneDrive\ncd Escritorio\npwd\ncd ..\ncd ..\ncd OneDrive\\Escritorio\ncd ~' },
    },
    {
      id: 'terminal-navegar-3',
      tipo: 'reto',
      titulo: 'Reto: un solo cd',
      enunciado: 'Llega a la carpeta «PROYECTOS REACT-PORTAFOLIOS» con un único comando `cd` usando su ruta completa.',
      pasos: [
        'Abre el explorador de archivos, entra en la carpeta y copia la ruta de la barra de direcciones.',
        'En la terminal escribe `cd "` , pega la ruta y cierra las comillas.',
        'Pulsa Intro y confirma con `pwd`.',
        'Usa la flecha ↑ para recuperar el comando y repetirlo desde otra carpeta: funciona igual porque es una ruta absoluta.',
      ],
      pista: 'Las comillas son obligatorias porque la ruta tiene espacios.',
      solucion: { lenguaje: 'bash', contenido: 'cd "C:\\Users\\agedj\\OneDrive\\Escritorio\\Gamma tech\\PROYECTOS REACT-PORTAFOLIOS"\npwd' },
    },
  ],
};
