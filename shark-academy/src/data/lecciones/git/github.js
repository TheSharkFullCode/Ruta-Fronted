/* Lección: subir tu proyecto a GitHub (remote, push, clone, pull y .gitignore). */
export default {
  id: 'github-subir',
  bloque: 'git',
  titulo: 'GitHub: tu código en la nube',
  pieza: 'cohete',
  objetivo: 'Conectar tu repositorio local con GitHub, subir cambios y descargar proyectos.',
  teoria: [
    {
      concepto: 'Local y remoto',
      texto: [
        'Tu repo **local** está en tu ordenador. El repo **remoto** está en GitHub. Git los conecta con un nombre: por costumbre, el remoto principal se llama `origin`.',
        'Primero creas el repo vacío en GitHub (botón **New**) y después lo conectas con tu carpeta.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'git remote add origin https://github.com/TheSharkFullCode/mi-web.git\ngit remote -v' },
    },
    {
      concepto: 'Subir: git push',
      texto: [
        '`git push` sube tus commits a GitHub. La primera vez se usa `-u` para que Git recuerde a dónde subir; las siguientes, basta con `git push`.',
        'Solo se suben **commits**. Un cambio sin commit no llega a GitHub.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'git branch -M main\ngit push -u origin main\n\n# a partir de aquí:\ngit push' },
    },
    {
      concepto: 'Bajar: clone y pull',
      texto: ['Para trabajar con un repo que ya existe en GitHub:'],
      puntos: [
        '`git clone <url>` descarga el repo entero la primera vez (crea la carpeta).',
        '`git pull` trae los cambios nuevos a un repo que ya tienes.',
        'Haz `git pull` antes de empezar a trabajar si has tocado el repo desde otro sitio (por ejemplo, editando el README en la web).',
      ],
    },
    {
      concepto: '.gitignore: lo que no se sube',
      texto: [
        'Algunos archivos **nunca** se suben: las dependencias (`node_modules`, que se reinstalan con `npm install`), la carpeta de compilación (`dist`) y los secretos (`.env`).',
        'Se escriben en un archivo `.gitignore` en la raíz del proyecto, uno por línea. Vite ya te crea uno.',
      ],
      codigo: { lenguaje: 'bash', contenido: '# .gitignore\nnode_modules\ndist\n.env' },
    },
  ],
  ejemplo: {
    titulo: 'Subir un proyecto nuevo a GitHub',
    texto: 'Proyecto con commits en local y repo vacío recién creado en GitHub. Así se conectan.',
    codigo: {
      lenguaje: 'bash',
      contenido: 'git remote add origin https://github.com/TheSharkFullCode/mi-web.git\ngit branch -M main\ngit push -u origin main\n\n# Días después, tras nuevos cambios:\ngit add .\ngit commit -m "feat: añade la sección de contacto"\ngit push',
    },
    explicacion: [
      '`remote add` conecta tu carpeta con el repo de GitHub.',
      '`branch -M main` llama main a tu rama principal.',
      '`push -u` sube y recuerda el destino.',
      'Desde entonces, el ciclo es siempre: add → commit → push.',
    ],
  },
  demo: {
    tipo: 'terminal',
    titulo: 'Sube tu web a GitHub',
    instrucciones: 'Tu repo local ya tiene commits y el remoto está creado en GitHub. Conéctalos y sube.',
    rutaInicial: '~/mi-web',
    misiones: [
      { pide: 'Conecta el remoto origin con https://github.com/oscar/mi-web.git', comando: 'git remote add origin https://github.com/oscar/mi-web.git' },
      { pide: 'Comprueba que está conectado', comando: 'git remote -v' },
      { pide: 'Sube la rama main y recuerda el destino', comando: 'git push -u origin main' },
    ],
    respuestas: {
      'git remote add origin https://github.com/oscar/mi-web.git': '',
      'git remote -v': 'origin  https://github.com/oscar/mi-web.git (fetch)\norigin  https://github.com/oscar/mi-web.git (push)',
      'git push -u origin main': 'Enumerating objects: 4, done.\nWriting objects: 100% (4/4), done.\nTo https://github.com/oscar/mi-web.git\n * [new branch]      main -> main\nbranch \'main\' set up to track \'origin/main\'.',
      'git status': 'On branch main\nnothing to commit, working tree clean',
    },
  },
  ejercicios: [
    {
      id: 'github-subir-1',
      tipo: 'practica',
      titulo: 'Sube tu diario-git',
      enunciado: 'Sube a GitHub el repo «diario-git» de la lección anterior.',
      pasos: [
        'En GitHub, pulsa **New**, llámalo `diario-git` y créalo **vacío** (sin README).',
        'Copia la URL que te da GitHub.',
        'En la terminal, dentro de la carpeta: `git remote add origin <url>`.',
        'Haz `git branch -M main` y `git push -u origin main`.',
        'Recarga la página de GitHub: tus commits están ahí.',
      ],
      pista: 'Si GitHub te pide iniciar sesión, la ventana aparece una sola vez y después Git lo recuerda.',
      solucion: { lenguaje: 'bash', contenido: 'git remote add origin https://github.com/TheSharkFullCode/diario-git.git\ngit branch -M main\ngit push -u origin main' },
    },
    {
      id: 'github-subir-2',
      tipo: 'practica',
      titulo: 'Clonar y traer cambios',
      enunciado: 'Edita el README desde la web de GitHub y tráete ese cambio a tu ordenador.',
      pasos: [
        'En GitHub, en tu repo, pulsa **Add a README** y guarda con un mensaje.',
        'En tu terminal, dentro del repo, haz `git pull`.',
        'Comprueba con `ls` que el README.md ya está en tu carpeta.',
        'Extra: en otra carpeta, haz `git clone <url>` para tener una segunda copia.',
      ],
      pista: '`pull` actualiza un repo que ya tienes; `clone` crea uno nuevo.',
      solucion: { lenguaje: 'bash', contenido: 'git pull\nls\ncd ..\ngit clone https://github.com/TheSharkFullCode/diario-git.git diario-copia' },
    },
    {
      id: 'github-subir-3',
      tipo: 'reto',
      titulo: 'Reto: tu tarjeta de presentación',
      enunciado: 'Crea un repo «sobre-mi» con un index.html con tu nombre y un .gitignore, súbelo y haz después un segundo commit desde tu ordenador.',
      pasos: [
        'Crea la carpeta, `git init`, `index.html` con un `<h1>` con tu nombre y un `.gitignore` con `node_modules`.',
        'Haz el primer commit.',
        'Crea el repo vacío en GitHub, conéctalo y haz `push -u`.',
        'Añade un párrafo sobre ti, haz commit y `git push`.',
        'Comprueba en GitHub que hay 2 commits.',
      ],
      pista: 'En GitHub, el número de commits aparece arriba a la derecha de la lista de archivos.',
      solucion: { lenguaje: 'bash', contenido: 'mkdir sobre-mi\ncd sobre-mi\ngit init\nni index.html\nni .gitignore\ngit add .\ngit commit -m "feat: tarjeta con mi nombre"\ngit remote add origin https://github.com/TheSharkFullCode/sobre-mi.git\ngit branch -M main\ngit push -u origin main\ngit add .\ngit commit -m "feat: añade un párrafo sobre mí"\ngit push' },
    },
  ],
};
