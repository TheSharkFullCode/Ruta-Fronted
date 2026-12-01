/* Lección: VS Code como un profesional (abrir proyectos, paleta, atajos y Emmet). */
export default {
  id: 'vscode-atajos',
  bloque: 'terminal',
  titulo: 'VS Code como un profesional',
  pieza: 'portatil',
  objetivo: 'Abrir proyectos desde la terminal y escribir código más rápido con los atajos que más se usan.',
  teoria: [
    {
      concepto: 'Abrir un proyecto entero',
      texto: [
        'VS Code trabaja mejor con **carpetas** que con archivos sueltos: así ve todo el proyecto, la terminal se abre en el sitio correcto y el buscador encuentra cualquier archivo.',
        'Desde la terminal, dentro de la carpeta del proyecto, escribe `code .` y se abre entera.',
      ],
      puntos: ['**Ctrl + ñ** abre y cierra la terminal integrada (en teclado español).', '**Ctrl + B** esconde o muestra el explorador de archivos.'],
    },
    {
      concepto: 'Encontrarlo todo',
      texto: ['En proyectos grandes no se buscan archivos con el ratón. Estos tres atajos te llevan a cualquier sitio:'],
      puntos: [
        '**Ctrl + P**: busca un archivo por su nombre.',
        '**Ctrl + Shift + P**: la paleta de comandos, para cualquier acción de VS Code.',
        '**Ctrl + Shift + F**: busca un texto en todos los archivos.',
      ],
    },
    {
      concepto: 'Editar líneas sin seleccionar',
      texto: ['Estos atajos trabajan sobre la línea donde está el cursor, sin seleccionar nada:'],
      puntos: [
        '**Alt + ↑ / ↓** mueve la línea arriba o abajo.',
        '**Shift + Alt + ↓** duplica la línea.',
        '**Ctrl + Shift + K** borra la línea entera.',
        '**Ctrl + D** selecciona la siguiente vez que aparece la misma palabra (para cambiarlas todas a la vez).',
        '**Ctrl + Ç** (teclado español) comenta o descomenta. En inglés es Ctrl + /.',
        '**Shift + Alt + F** ordena el código (formatear).',
      ],
    },
    {
      concepto: 'Emmet: HTML a la velocidad de la luz',
      texto: [
        'Emmet viene incluido en VS Code. Escribes una abreviatura y al pulsar **Tab** se convierte en HTML.',
        'En un `.html` vacío, escribe `!` y pulsa Tab: tienes la estructura completa de la página.',
      ],
      codigo: { lenguaje: 'html', contenido: '<!-- Escribe esto y pulsa Tab: -->\nul>li*3\n\n<!-- Y obtienes: -->\n<ul>\n  <li></li>\n  <li></li>\n  <li></li>\n</ul>' },
    },
  ],
  ejemplo: {
    titulo: 'De la terminal a la página en 4 movimientos',
    texto: 'Así empieza una web cualquier programador: terminal, VS Code y Emmet.',
    codigo: { lenguaje: 'bash', contenido: 'mkdir landing\ncd landing\nni index.html\ncode .\n# En VS Code: abre index.html, escribe ! y pulsa Tab' },
    explicacion: [
      'Creas la carpeta y el archivo desde la terminal.',
      '`code .` abre la carpeta en VS Code.',
      'Con `!` + Tab, Emmet escribe por ti la estructura HTML.',
      'Ctrl + ñ abre una terminal ya colocada dentro de `landing`.',
    ],
  },
  ejercicios: [
    {
      id: 'vscode-atajos-1',
      tipo: 'practica',
      titulo: 'Abrir y navegar',
      enunciado: 'Abre tu proyecto Memoria Maestra en VS Code desde la terminal y busca archivos sin el ratón.',
      pasos: [
        'Con `cd`, entra en la carpeta del proyecto.',
        'Escribe `code .`.',
        'Pulsa Ctrl + P, escribe `App` y abre App.jsx.',
        'Pulsa Ctrl + Shift + F y busca la palabra `tomate`: mira en cuántos archivos sale.',
      ],
      pista: 'En Ctrl + P no hace falta escribir el nombre completo: basta con unas letras.',
      solucion: { lenguaje: 'bash', contenido: 'cd "C:\\Users\\agedj\\OneDrive\\Escritorio\\Gamma tech\\PROYECTOS REACT-PORTAFOLIOS"\ncd "SUPER - - MEMORIA\\Memoria-Maestra"\ncode .' },
    },
    {
      id: 'vscode-atajos-2',
      tipo: 'practica',
      titulo: 'Gimnasio de atajos',
      enunciado: 'En un archivo de prueba, practica los atajos de línea hasta hacerlos sin mirar.',
      pasos: [
        'Crea `atajos.html` y escribe `ul>li*5` + Tab.',
        'Escribe un texto en el primer li y duplícalo 3 veces con Shift + Alt + ↓.',
        'Mueve la última línea arriba del todo con Alt + ↑.',
        'Comenta dos líneas con Ctrl + Ç y formatea con Shift + Alt + F.',
      ],
      pista: 'Repite cada atajo 5 veces: la memoria de los dedos se entrena igual que la otra.',
      solucion: { lenguaje: 'html', contenido: '<ul>\n  <!-- <li>Repaso</li> -->\n  <li>Repaso</li>\n  <li>Repaso</li>\n</ul>' },
    },
    {
      id: 'vscode-atajos-3',
      tipo: 'reto',
      titulo: 'Reto: página base con Emmet',
      enunciado: 'Crea desde la terminal una carpeta «emmet-reto» con un index.html y monta su estructura solo con Emmet: cabecera, menú de 4 enlaces y 3 secciones.',
      pasos: [
        'Crea la carpeta y el archivo desde la terminal y ábrelos con `code .`.',
        'Escribe `!` + Tab para la estructura.',
        'Dentro del body escribe `header>nav>a*4` + Tab.',
        'Debajo escribe `main>section*3>h2+p` + Tab.',
        'Usa Ctrl + D para escribir el mismo texto en los 3 h2 a la vez.',
      ],
      pista: '`>` mete dentro, `+` pone al lado y `*` repite.',
      solucion: { lenguaje: 'html', contenido: '<header>\n  <nav>\n    <a href=""></a>\n    <a href=""></a>\n    <a href=""></a>\n    <a href=""></a>\n  </nav>\n</header>\n<main>\n  <section><h2></h2><p></p></section>\n  <section><h2></h2><p></p></section>\n  <section><h2></h2><p></p></section>\n</main>' },
    },
  ],
};
