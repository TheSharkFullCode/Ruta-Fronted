/* Lección: ramas en Git (branch, switch, merge, conflictos y pull request). */
export default {
  id: 'git-ramas',
  bloque: 'git',
  titulo: 'Ramas: probar sin romper nada',
  pieza: 'llave',
  objetivo: 'Trabajar en una rama aparte, unirla a main y saber qué hacer si Git encuentra un conflicto.',
  teoria: [
    {
      concepto: 'Qué es una rama',
      texto: [
        'Una **rama** es una línea de trabajo paralela. `main` es la rama principal, la que funciona. Para algo nuevo creas otra rama: si sale mal, `main` sigue intacta.',
        'Así trabajan los equipos: cada persona en su rama y, cuando está listo, se une a `main`.',
      ],
    },
    {
      concepto: 'Crear y cambiar de rama',
      texto: ['`git switch` es el comando moderno para moverte entre ramas. Con `-c` crea la rama y se cambia a ella en un solo paso.'],
      puntos: [
        '`git branch` lista las ramas; la tuya lleva un asterisco.',
        '`git switch -c nueva-rama` crea la rama y entra en ella.',
        '`git switch main` vuelve a main.',
        'Nombres claros: `feature/formulario`, `fix/menu-movil`.',
      ],
    },
    {
      concepto: 'Unir ramas: merge',
      texto: [
        'Cuando tu rama está lista, vuelves a `main` y la unes con `git merge`. Los commits de la rama pasan a main.',
        'Después puedes borrar la rama, que ya no hace falta, con `git branch -d nombre`.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'git switch main\ngit merge feature/formulario\ngit branch -d feature/formulario' },
    },
    {
      concepto: 'Conflictos y pull requests',
      texto: [
        'Si dos ramas cambian **la misma línea**, Git no sabe con cuál quedarse y marca un **conflicto**. No es un error grave: abres el archivo, eliges qué versión se queda (VS Code te da botones), guardas y haces commit.',
        'En GitHub, unir ramas se hace con una **pull request** (PR): propones el cambio, se revisa y se pulsa **Merge**.',
      ],
      codigo: { lenguaje: 'bash', contenido: '<<<<<<< HEAD\n<h1>Bienvenido</h1>\n=======\n<h1>Hola, soy Oscar</h1>\n>>>>>>> feature/titulo' },
    },
  ],
  ejemplo: {
    titulo: 'Una funcionalidad nueva en su rama',
    texto: 'Añadimos un formulario sin tocar main hasta que está terminado.',
    codigo: {
      lenguaje: 'bash',
      contenido: 'git switch -c feature/formulario\n# ...editas contacto.html...\ngit add .\ngit commit -m "feat: formulario de contacto"\n\ngit switch main\ngit merge feature/formulario\ngit push\ngit branch -d feature/formulario',
    },
    explicacion: [
      'Creas la rama y trabajas en ella con commits normales.',
      'Vuelves a main cuando la funcionalidad está lista.',
      '`merge` trae los commits de la rama a main.',
      'Subes main y borras la rama, que ya no hace falta.',
    ],
  },
  demo: {
    tipo: 'terminal',
    titulo: 'Trabaja en una rama',
    instrucciones: 'Crea una rama para el menú, haz un commit y únela a main.',
    rutaInicial: '~/mi-web',
    misiones: [
      { pide: 'Crea la rama feature/menu y entra en ella', comando: 'git switch -c feature/menu' },
      { pide: 'Haz el commit "feat: menu"', comando: 'git commit -am "feat: menu"' },
      { pide: 'Vuelve a la rama main', comando: 'git switch main' },
      { pide: 'Une la rama feature/menu', comando: 'git merge feature/menu' },
      { pide: 'Lista las ramas', comando: 'git branch' },
    ],
    respuestas: {
      'git switch -c feature/menu': "Switched to a new branch 'feature/menu'",
      'git commit -am "feat: menu"': '[feature/menu 7d3e2b0] feat: menu\n 1 file changed, 8 insertions(+)',
      'git switch main': "Switched to branch 'main'",
      'git merge feature/menu': 'Updating 4f2a9c1..7d3e2b0\nFast-forward\n index.html | 8 ++++++++',
      'git branch': '  feature/menu\n* main',
      'git status': 'On branch main\nnothing to commit, working tree clean',
    },
  },
  ejercicios: [
    {
      id: 'git-ramas-1',
      tipo: 'practica',
      titulo: 'Tu primera rama',
      enunciado: 'En tu repo «sobre-mi», crea una rama para añadir una lista de aficiones y únela a main.',
      pasos: [
        'Crea la rama con `git switch -c feature/aficiones`.',
        'Añade una `<ul>` con 3 aficiones y haz commit.',
        'Vuelve a main: la lista desaparece (está en la otra rama).',
        'Haz `git merge feature/aficiones`: la lista vuelve.',
        'Sube con `git push` y borra la rama.',
      ],
      pista: 'Que la lista «desaparezca» al volver a main es la prueba de que las ramas funcionan.',
      solucion: { lenguaje: 'bash', contenido: 'git switch -c feature/aficiones\ngit add .\ngit commit -m "feat: lista de aficiones"\ngit switch main\ngit merge feature/aficiones\ngit push\ngit branch -d feature/aficiones' },
    },
    {
      id: 'git-ramas-2',
      tipo: 'practica',
      titulo: 'Provoca y resuelve un conflicto',
      enunciado: 'Cambia el mismo título en dos ramas distintas, únelas y resuelve el conflicto.',
      pasos: [
        'Crea la rama `feature/titulo`, cambia el `<h1>` a «Bienvenido» y haz commit.',
        'Vuelve a main, cambia ese mismo `<h1>` a «Hola» y haz otro commit.',
        'Haz `git merge feature/titulo`: Git avisa del conflicto.',
        'En VS Code elige una opción (*Accept Current*, *Accept Incoming* o ambas) y guarda.',
        'Termina con `git add .` y `git commit`.',
      ],
      pista: 'Las marcas `<<<<<<<`, `=======` y `>>>>>>>` tienen que desaparecer del archivo antes del commit.',
      solucion: { lenguaje: 'bash', contenido: 'git switch -c feature/titulo\ngit commit -am "feat: título Bienvenido"\ngit switch main\ngit commit -am "feat: título Hola"\ngit merge feature/titulo\n# resuelves en VS Code\ngit add .\ngit commit -m "fix: resuelve el conflicto del título"' },
    },
    {
      id: 'git-ramas-3',
      tipo: 'reto',
      titulo: 'Reto: tu primera pull request',
      enunciado: 'Sube una rama a GitHub y únela con una pull request, como en un equipo de verdad.',
      pasos: [
        'Crea `feature/contacto`, añade tu correo en el HTML y haz commit.',
        'Sube la rama con `git push -u origin feature/contacto`.',
        'En GitHub pulsa **Compare & pull request**, escribe qué hace y créala.',
        'Revisa los cambios en la pestaña **Files changed** y pulsa **Merge pull request**.',
        'En tu ordenador: `git switch main` y `git pull` para traerte el resultado.',
      ],
      pista: 'Después del merge en GitHub, tu main local está desactualizado hasta que haces pull.',
      solucion: { lenguaje: 'bash', contenido: 'git switch -c feature/contacto\ngit commit -am "feat: añade el correo de contacto"\ngit push -u origin feature/contacto\n# PR y merge en GitHub\ngit switch main\ngit pull' },
    },
  ],
};
