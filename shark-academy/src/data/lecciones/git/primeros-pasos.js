/* Lección: Git en local (repositorio, estados, add, commit y log). */
export default {
  id: 'git-primeros-pasos',
  bloque: 'git',
  titulo: 'Git: guardar tu trabajo por versiones',
  pieza: 'rama-git',
  objetivo: 'Entender cómo guarda Git tu trabajo y hacer tus primeros commits con buenos mensajes.',
  teoria: [
    {
      concepto: 'Git y GitHub no son lo mismo',
      texto: [
        '**Git** es un programa que vive en tu ordenador y guarda «fotos» de tu proyecto cada vez que se lo pides. Si algo se rompe, vuelves a una foto anterior.',
        '**GitHub** es una web donde subes esas fotos para tenerlas en la nube, compartirlas y enseñarlas en tu portfolio.',
      ],
      puntos: ['Git funciona sin internet.', 'GitHub es solo uno de los sitios donde guardar repos (también hay GitLab o Bitbucket).'],
    },
    {
      concepto: 'Repositorio y primera configuración',
      texto: [
        'Un **repositorio** (repo) es una carpeta vigilada por Git. Se crea con `git init` y Git guarda su historial en una carpeta oculta `.git`.',
        'La primera vez en un ordenador, dile a Git quién eres: tu nombre y tu correo saldrán en cada commit.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'git config --global user.name "Oscar Rodríguez"\ngit config --global user.email "tu-correo@ejemplo.com"\n\ngit init' },
    },
    {
      concepto: 'Los tres sitios de un archivo',
      texto: ['Un cambio pasa por tres zonas antes de quedar guardado. Entenderlas es entender Git:'],
      puntos: [
        '**Directorio de trabajo**: donde editas. Git ve que algo ha cambiado.',
        '**Staging** (zona de preparación): eliges qué cambios van en la próxima foto con `git add`.',
        '**Historial**: `git commit` hace la foto y la guarda para siempre con un mensaje.',
        '`git status` te dice en qué zona está cada archivo. Úsalo siempre.',
      ],
    },
    {
      concepto: 'Commits con buenos mensajes',
      texto: [
        'Un commit es una foto con un mensaje que explica **qué** cambió. Un buen mensaje es corto, en presente y concreto.',
        '`git log --oneline` te enseña el historial, un commit por línea.',
      ],
      puntos: ['✅ `feat: añade el formulario de contacto`', '✅ `fix: corrige el color del botón`', '❌ `cambios`, `asdf`, `ya funciona`'],
    },
  ],
  ejemplo: {
    titulo: 'Del proyecto vacío al primer commit',
    texto: 'El ciclo que repetirás miles de veces: cambiar, revisar, preparar y guardar.',
    codigo: {
      lenguaje: 'bash',
      contenido: 'cd mi-web\ngit init\ngit status\n# Untracked files: index.html\n\ngit add .\ngit commit -m "feat: estructura inicial de la web"\ngit log --oneline\n# a1b2c3d feat: estructura inicial de la web',
    },
    explicacion: [
      '`git init` convierte la carpeta en repositorio.',
      '`git status` avisa de que index.html es nuevo (*untracked*).',
      '`git add .` prepara todos los cambios; el punto significa «todo lo de aquí».',
      '`git commit -m` hace la foto con su mensaje y `git log` la enseña.',
    ],
  },
  demo: {
    tipo: 'terminal',
    titulo: 'Tu primer commit',
    instrucciones: 'Estás dentro de la carpeta mi-web. Sigue las misiones para hacer tu primer commit.',
    rutaInicial: '~/mi-web',
    misiones: [
      { pide: 'Convierte la carpeta en un repositorio', comando: 'git init' },
      { pide: 'Mira el estado de los archivos', comando: 'git status' },
      { pide: 'Prepara todos los cambios', comando: 'git add .' },
      { pide: 'Haz el commit con el mensaje "primer commit"', comando: 'git commit -m "primer commit"' },
      { pide: 'Mira el historial en una línea', comando: 'git log --oneline' },
    ],
    respuestas: {
      'git init': 'Initialized empty Git repository in /Users/oscar/mi-web/.git/',
      'git status': 'On branch main\nUntracked files:\n  index.html\n  style.css',
      'git add .': '',
      'git commit -m "primer commit"': '[main (root-commit) 4f2a9c1] primer commit\n 2 files changed, 12 insertions(+)',
      'git log --oneline': '4f2a9c1 (HEAD -> main) primer commit',
      ls: 'index.html   style.css',
    },
  },
  ejercicios: [
    {
      id: 'git-primeros-pasos-1',
      tipo: 'practica',
      titulo: 'Configura Git',
      enunciado: 'Deja Git configurado con tu nombre y tu correo y comprueba que está bien.',
      pasos: [
        'Escribe `git --version` para comprobar que Git está instalado.',
        'Configura tu nombre con `git config --global user.name`.',
        'Configura tu correo (el mismo de GitHub) con `git config --global user.email`.',
        'Compruébalo con `git config --global --list`.',
      ],
      pista: 'El nombre va entre comillas porque tiene un espacio.',
      solucion: { lenguaje: 'bash', contenido: 'git --version\ngit config --global user.name "Oscar Rodríguez"\ngit config --global user.email "tu-correo@ejemplo.com"\ngit config --global --list' },
    },
    {
      id: 'git-primeros-pasos-2',
      tipo: 'practica',
      titulo: 'Tres commits',
      enunciado: 'Crea un repo «diario-git» y haz tres commits: uno al crear el index.html, otro al añadirle un título y otro al crear el style.css.',
      pasos: [
        'Crea la carpeta, entra y haz `git init`.',
        'Crea `index.html`, haz `git add .` y `git commit -m "feat: crea index.html"`.',
        'Escribe un `<h1>` en el HTML, mira `git status` y haz el segundo commit.',
        'Crea `style.css` y haz el tercero.',
        'Mira los tres con `git log --oneline`.',
      ],
      pista: 'Antes de cada commit, `git status` te dice qué va a entrar.',
      solucion: { lenguaje: 'bash', contenido: 'mkdir diario-git\ncd diario-git\ngit init\nni index.html\ngit add .\ngit commit -m "feat: crea index.html"\ngit add .\ngit commit -m "feat: añade el título"\nni style.css\ngit add .\ngit commit -m "feat: añade los estilos"\ngit log --oneline' },
    },
    {
      id: 'git-primeros-pasos-3',
      tipo: 'reto',
      titulo: 'Reto: elegir qué entra en el commit',
      enunciado: 'Modifica dos archivos, pero guarda cada cambio en un commit distinto usando git add con el nombre del archivo.',
      pasos: [
        'En tu repo «diario-git», cambia algo en `index.html` y algo en `style.css`.',
        'Haz `git status`: los dos aparecen como modificados.',
        'Prepara solo el HTML con `git add index.html` y haz su commit.',
        'Vuelve a mirar `git status`: solo queda el CSS. Haz su commit.',
      ],
      pista: '`git add .` mete todo; `git add archivo` mete solo ese archivo.',
      solucion: { lenguaje: 'bash', contenido: 'git status\ngit add index.html\ngit commit -m "feat: cambia el título"\ngit status\ngit add style.css\ngit commit -m "style: cambia el color del título"' },
    },
  ],
};
