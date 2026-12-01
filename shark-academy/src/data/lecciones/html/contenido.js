/* Lección: enlaces, imágenes, listas y tablas. */
export default {
  id: 'html-contenido',
  bloque: 'html',
  titulo: 'Enlaces, imágenes, listas y tablas',
  pieza: 'bloques',
  objetivo: 'Llenar una página de contenido real: enlazar, mostrar imágenes accesibles y ordenar datos en listas y tablas.',
  teoria: [
    {
      concepto: 'Enlaces: <a>',
      texto: [
        'El enlace es lo que convierte páginas sueltas en una **web**. El atributo `href` dice a dónde lleva.',
        'Puede llevar a otra web (ruta absoluta con `https://`), a otra página de tu proyecto (ruta relativa) o a una parte de la misma página con `#id`.',
      ],
      puntos: ['`target="_blank"` lo abre en otra pestaña.', 'El texto del enlace debe decir a dónde va: «Ver mi GitHub», nunca «pincha aquí».'],
      codigo: { lenguaje: 'html', contenido: '<a href="https://github.com/TheSharkFullCode" target="_blank">Ver mi GitHub</a>\n<a href="contacto.html">Contacto</a>\n<a href="#proyectos">Ir a proyectos</a>' },
    },
    {
      concepto: 'Imágenes: <img>',
      texto: [
        '`<img>` no tiene cierre. Necesita dos atributos: `src` (dónde está la imagen) y `alt` (qué muestra).',
        'El `alt` es obligatorio: lo leen las personas ciegas con su lector de pantalla y aparece si la imagen no carga. Si la imagen es solo decorativa, se deja vacío: `alt=""`.',
      ],
      codigo: { lenguaje: 'html', contenido: '<img src="img/perfil.jpg" alt="Oscar sonriendo delante de su portátil" width="200" />' },
    },
    {
      concepto: 'Listas: ul, ol y li',
      texto: ['Las listas agrupan elementos parecidos. Cada elemento va en un `<li>`.'],
      puntos: ['`<ul>`: lista **sin orden** (con puntos), como una lista de la compra.', '`<ol>`: lista **ordenada** (con números), como los pasos de una receta.', 'Se pueden anidar: una lista dentro de un `<li>`.', 'Los menús de navegación también son listas de enlaces.'],
    },
    {
      concepto: 'Tablas: datos en filas y columnas',
      texto: [
        'Las tablas son **solo para datos** (horarios, precios, notas), nunca para maquetar la página.',
        'Se construyen por filas: `<table>` contiene filas `<tr>`; cada fila, celdas `<td>`. Las celdas de cabecera son `<th>`, y se agrupan en `<thead>` y `<tbody>`.',
      ],
      codigo: { lenguaje: 'html', contenido: '<table>\n  <thead>\n    <tr><th>Bloque</th><th>Semanas</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML y CSS</td><td>3</td></tr>\n    <tr><td>JavaScript</td><td>6</td></tr>\n  </tbody>\n</table>' },
    },
  ],
  ejemplo: {
    titulo: 'Mi tarjeta de portfolio',
    texto: 'Junta los cuatro elementos: imagen con alt, lista de tecnologías, tabla de proyectos y enlaces.',
    codigo: {
      lenguaje: 'html',
      contenido: '<h1>Oscar Rodríguez</h1>\n<img src="img/perfil.jpg" alt="Foto de Oscar" width="150" />\n\n<h2>Tecnologías</h2>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>React</li>\n</ul>\n\n<h2>Proyectos</h2>\n<table>\n  <tr><th>Proyecto</th><th>Tecnología</th></tr>\n  <tr><td>Memoria Maestra</td><td>React</td></tr>\n  <tr><td>Mi Camino</td><td>Angular</td></tr>\n</table>\n\n<a href="https://github.com/TheSharkFullCode" target="_blank">Ver mi GitHub</a>',
    },
    explicacion: ['El `alt` describe la foto para quien no puede verla.', '`<ul>` porque el orden de las tecnologías no importa.', 'La tabla tiene una fila de cabecera con `<th>`.', 'El enlace dice a dónde lleva y se abre en otra pestaña.'],
  },
  demo: {
    tipo: 'web',
    titulo: 'Editor en vivo',
    instrucciones: 'Añade un tercer elemento a cada lista y una fila nueva a la tabla.',
    html: '<h2>Mi lista de la compra</h2>\n<ul>\n  <li>Arroz</li>\n  <li>Frijoles</li>\n</ul>\n\n<h2>Pasos</h2>\n<ol>\n  <li>Abrir VS Code</li>\n  <li>Escribir HTML</li>\n</ol>\n\n<table border="1">\n  <tr><th>Día</th><th>Tema</th></tr>\n  <tr><td>Lunes</td><td>HTML</td></tr>\n</table>\n\n<a href="https://developer.mozilla.org/es/" target="_blank">Documentación de MDN</a>',
  },
  ejercicios: [
    {
      id: 'html-contenido-1',
      tipo: 'practica',
      titulo: 'Menú de enlaces',
      enunciado: 'Crea un menú con una lista de 4 enlaces: dos a otras páginas de tu proyecto, uno a tu GitHub y uno a una sección de la misma página.',
      pasos: ['Crea una `<ul>` con 4 `<li>`.', 'Dentro de cada `<li>`, un `<a>` con su `href`.', 'El de GitHub, con `target="_blank"`.', 'Crea abajo una sección con `id="contacto"` y enlázala con `href="#contacto"`.'],
      pista: 'El enlace interno usa `#` + el id del elemento al que quieres saltar.',
      solucion: { lenguaje: 'html', contenido: '<ul>\n  <li><a href="index.html">Inicio</a></li>\n  <li><a href="proyectos.html">Proyectos</a></li>\n  <li><a href="https://github.com/TheSharkFullCode" target="_blank">GitHub</a></li>\n  <li><a href="#contacto">Contacto</a></li>\n</ul>\n\n<section id="contacto">\n  <h2>Contacto</h2>\n</section>' },
    },
    {
      id: 'html-contenido-2',
      tipo: 'practica',
      titulo: 'Galería con alt',
      enunciado: 'Haz una galería de 3 imágenes de internet, cada una con un alt que la describa bien y un enlace a su origen.',
      pasos: ['Busca 3 imágenes y copia su dirección (clic derecho → Copiar dirección de imagen).', 'Crea 3 `<img>` con su `src`.', 'Escribe un `alt` que describa la imagen como se la contarías a alguien por teléfono.', 'Debajo de cada una, un enlace «Ver original».'],
      pista: 'Un buen alt describe lo importante: «Playa de arena blanca al atardecer», no «imagen1».',
      solucion: { lenguaje: 'html', contenido: '<img src="https://picsum.photos/id/1011/300/200" alt="Persona en una barca en un lago de montaña" />\n<a href="https://picsum.photos" target="_blank">Ver original</a>' },
    },
    {
      id: 'html-contenido-3',
      tipo: 'reto',
      titulo: 'Reto: tu horario de estudio',
      enunciado: 'Crea una tabla con tu horario de estudio de la semana (días en columnas y franjas en filas) y, debajo, una lista ordenada con tus 3 metas.',
      pasos: ['Crea `<table>` con `<thead>` y `<tbody>`.', 'En la cabecera, un `<th>` vacío y los días de lunes a domingo.', 'Una fila por franja (Mañana, Tarde, Noche), con su `<th>` y lo que estudias cada día.', 'Debajo, un `<ol>` con tus 3 metas de estudio.'],
      pista: 'Cada fila tiene que tener el mismo número de celdas que la cabecera.',
      solucion: { lenguaje: 'html', contenido: '<table>\n  <thead>\n    <tr><th></th><th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th><th>Vie</th><th>Sáb</th><th>Dom</th></tr>\n  </thead>\n  <tbody>\n    <tr><th>Mañana</th><td>HTML</td><td>CSS</td><td>HTML</td><td>CSS</td><td>Repaso</td><td>Proyecto</td><td>Proyecto</td></tr>\n  </tbody>\n</table>\n<ol>\n  <li>Terminar el bloque de HTML</li>\n  <li>Subir mi portfolio a GitHub</li>\n  <li>Empezar CSS</li>\n</ol>' },
    },
  ],
};
