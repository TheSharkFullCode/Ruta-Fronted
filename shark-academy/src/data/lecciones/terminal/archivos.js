/* Lección: crear, mover, copiar y borrar archivos y carpetas desde la terminal. */
export default {
  id: 'terminal-archivos',
  bloque: 'terminal',
  titulo: 'Crear, mover y borrar',
  pieza: 'bloques',
  objetivo: 'Montar la estructura de carpetas y archivos de un proyecto en segundos, sin el explorador.',
  teoria: [
    {
      concepto: 'Crear carpetas: mkdir',
      texto: [
        '`mkdir` (*make directory*) crea una carpeta nueva dentro de la carpeta en la que estás.',
        'Los nombres de carpetas de proyecto se escriben **sin espacios ni tildes**: usa guiones (`mi-web`). Te ahorrarás comillas y errores raros con Git y Vite.',
      ],
      codigo: { lenguaje: 'bash', contenido: 'mkdir mi-web\ncd mi-web' },
    },
    {
      concepto: 'Crear archivos',
      texto: [
        'En Mac, Linux y Git Bash se usa `touch nombre.ext`. **PowerShell no tiene touch**: su equivalente es `ni` (*New-Item*).',
        'Otra opción que funciona en todas partes: abrir la carpeta en VS Code con `code .` y crear los archivos desde allí.',
      ],
      codigo: { lenguaje: 'bash', contenido: '# Mac, Linux o Git Bash\ntouch index.html\n\n# PowerShell (Windows)\nni index.html\nni style.css' },
    },
    {
      concepto: 'Mover, renombrar y copiar',
      texto: ['`mv` mueve un archivo a otra carpeta. Si le das un nombre nuevo en la misma carpeta, lo **renombra**. `cp` hace una copia y deja el original donde estaba.'],
      puntos: [
        '`mv style.css css` → mueve style.css a la carpeta css.',
        '`mv viejo.html nuevo.html` → lo renombra.',
        '`cp index.html copia.html` → hace una copia.',
      ],
    },
    {
      concepto: 'Borrar con cuidado: rm',
      texto: [
        '`rm archivo` borra un archivo y `rm -r carpeta` borra una carpeta con todo lo que tiene dentro (en PowerShell: `rm carpeta -Recurse`).',
        '**Atención:** la terminal no usa la papelera. Lo que borras con `rm` desaparece para siempre. Antes de borrar, haz `ls` y comprueba dónde estás con `pwd`.',
      ],
    },
  ],
  ejemplo: {
    titulo: 'La estructura de una web en 30 segundos',
    texto: 'Creamos la carpeta de un proyecto con su HTML, su CSS dentro de una carpeta propia y lo abrimos en VS Code.',
    codigo: {
      lenguaje: 'bash',
      contenido: 'mkdir mi-web\ncd mi-web\nni index.html\nmkdir css\nni css\\style.css\nls\n#  css   index.html\ncode .',
    },
    explicacion: [
      '`mkdir` y `cd` crean la carpeta y entran en ella.',
      '`ni` crea los archivos vacíos (en Mac sería `touch`).',
      '`css\\style.css` crea el archivo directamente dentro de la carpeta css.',
      '`code .` abre en VS Code la carpeta actual (el punto significa «aquí»).',
    ],
  },
  demo: {
    tipo: 'terminal',
    titulo: 'Construye tu proyecto',
    instrucciones: 'Monta la estructura de un proyecto. Esta terminal imita a Git Bash, así que aquí sí existe touch.',
    rutaInicial: '~/Desktop',
    misiones: [
      { pide: 'Crea una carpeta llamada mi-web', comando: 'mkdir mi-web' },
      { pide: 'Entra en ella', comando: 'cd mi-web' },
      { pide: 'Crea el archivo index.html', comando: 'touch index.html' },
      { pide: 'Comprueba que está', comando: 'ls' },
    ],
    respuestas: {
      'mkdir mi-web': '',
      'cd mi-web': { salida: '', ruta: '~/Desktop/mi-web' },
      'touch index.html': '',
      ls: 'index.html',
      pwd: '/Users/oscar/Desktop',
    },
  },
  ejercicios: [
    {
      id: 'terminal-archivos-1',
      tipo: 'practica',
      titulo: 'Tu primera estructura',
      enunciado: 'Crea en tu Escritorio una carpeta «practica-terminal» con un index.html y una carpeta img.',
      pasos: [
        'Ve al Escritorio con `cd`.',
        'Crea la carpeta `practica-terminal` y entra en ella.',
        'Crea `index.html` con `ni` y la carpeta `img` con `mkdir`.',
        'Comprueba con `ls` que están los dos.',
      ],
      pista: 'Si `ni` te pide confirmar algo, revisa que el nombre esté bien escrito.',
      solucion: { lenguaje: 'bash', contenido: 'cd ~\\OneDrive\\Escritorio\nmkdir practica-terminal\ncd practica-terminal\nni index.html\nmkdir img\nls' },
    },
    {
      id: 'terminal-archivos-2',
      tipo: 'practica',
      titulo: 'Ordenar archivos',
      enunciado: 'Dentro de «practica-terminal», crea un style.css suelto y muévelo a una carpeta css. Después haz una copia de index.html.',
      pasos: [
        'Crea `style.css` y la carpeta `css`.',
        'Mueve el archivo con `mv style.css css`.',
        'Copia el HTML con `cp index.html contacto.html`.',
        'Haz `ls` y `ls css` para comprobarlo.',
      ],
      pista: '`ls css` te enseña lo que hay dentro de la carpeta css sin entrar en ella.',
      solucion: { lenguaje: 'bash', contenido: 'ni style.css\nmkdir css\nmv style.css css\ncp index.html contacto.html\nls\nls css' },
    },
    {
      id: 'terminal-archivos-3',
      tipo: 'reto',
      titulo: 'Reto: dos webs y limpieza',
      enunciado: 'Crea «ejercicio-terminal» con dos carpetas, web1 (index.html y style.css) y web2 (README.md). Borra style.css, abre index.html en VS Code y, al final, borra toda la carpeta.',
      pasos: [
        'Desde el Escritorio: `mkdir ejercicio-terminal` y entra.',
        'Crea `web1` y `web2`.',
        'Entra en `web1` y crea `index.html` y `style.css`. Sal con `cd ..`.',
        'Entra en `web2` y crea `README.md`. Sal con `cd ..`.',
        'Vuelve a `web1`, borra `style.css` con `rm` y abre el HTML con `code index.html`.',
        'Sube al Escritorio y borra la carpeta entera con `rm ejercicio-terminal -Recurse`.',
      ],
      pista: 'Antes de borrar la carpeta entera, haz `pwd`: tienes que estar en el Escritorio, no dentro de ella.',
      solucion: {
        lenguaje: 'bash',
        contenido: 'mkdir ejercicio-terminal\ncd ejercicio-terminal\nmkdir web1\nmkdir web2\ncd web1\nni index.html\nni style.css\ncd ..\ncd web2\nni README.md\ncd ..\ncd web1\nrm style.css\ncode index.html\ncd ..\\..\nrm ejercicio-terminal -Recurse',
      },
    },
  ],
};
