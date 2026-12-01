/* Lección: HTML semántico y formularios accesibles. */
export default {
  id: 'html-semantica',
  bloque: 'html',
  titulo: 'Semántica y formularios',
  pieza: 'lupa',
  objetivo: 'Estructurar una página con etiquetas que tienen significado y crear formularios que todo el mundo pueda usar.',
  teoria: [
    {
      concepto: 'Por qué importa la semántica',
      texto: [
        'Un `<div>` es una caja sin significado. Las etiquetas **semánticas** dicen qué es cada parte: la cabecera, el menú, el contenido principal…',
        'Ayudan a tres «lectores»: a las personas que usan **lector de pantalla**, a **Google** (que entiende mejor tu web) y a **ti** (tu código se lee como un índice).',
      ],
    },
    {
      concepto: 'Las etiquetas de estructura',
      texto: ['Casi todas las webs usan este esquema:'],
      puntos: [
        '`<header>`: la cabecera (logo y menú).',
        '`<nav>`: el menú de navegación.',
        '`<main>`: el contenido principal; solo uno por página.',
        '`<section>`: un bloque temático con su título.',
        '`<article>`: contenido que tiene sentido solo (una noticia, una tarjeta de proyecto).',
        '`<aside>`: contenido complementario. `<footer>`: el pie.',
      ],
    },
    {
      concepto: 'Formularios: form, label e input',
      texto: [
        '`<form>` agrupa los campos. Cada campo es un `<input>` (o un `<textarea>` para texto largo) y **siempre** lleva su `<label>`.',
        'El `label` se une al campo con `for` = `id`. Así, al pulsar el texto se activa el campo y el lector de pantalla lo anuncia.',
      ],
      codigo: { lenguaje: 'html', contenido: '<label for="email">Correo</label>\n<input id="email" type="email" name="email" required />' },
    },
    {
      concepto: 'Tipos de campo y validación',
      texto: ['El atributo `type` cambia el campo y el teclado del móvil. El navegador valida solo, sin JavaScript:'],
      puntos: [
        '`text`, `email`, `password`, `number`, `date`, `tel`.',
        '`checkbox` (varias opciones) y `radio` (una sola, con el mismo `name`).',
        '`required` obliga a rellenarlo; `minlength` y `maxlength` limitan el texto.',
        '`placeholder` es una pista, **no** sustituye al label.',
        'El botón final: `<button type="submit">Enviar</button>`.',
      ],
    },
  ],
  ejemplo: {
    titulo: 'Página de contacto completa',
    texto: 'Estructura semántica con un formulario accesible y validado por el navegador.',
    codigo: {
      lenguaje: 'html',
      contenido: '<header>\n  <nav>\n    <a href="index.html">Inicio</a>\n    <a href="contacto.html">Contacto</a>\n  </nav>\n</header>\n<main>\n  <section>\n    <h1>Contacto</h1>\n    <form>\n      <label for="nombre">Nombre</label>\n      <input id="nombre" type="text" required />\n\n      <label for="correo">Correo</label>\n      <input id="correo" type="email" required />\n\n      <label for="mensaje">Mensaje</label>\n      <textarea id="mensaje" minlength="10"></textarea>\n\n      <button type="submit">Enviar</button>\n    </form>\n  </section>\n</main>\n<footer>© Oscar Rodríguez</footer>',
    },
    explicacion: ['header, nav, main y footer dan el esquema de la página.', 'Cada campo tiene su label unido con for e id.', '`type="email"` comprueba que haya una @.', '`required` y `minlength` validan sin una línea de JavaScript.'],
  },
  demo: {
    tipo: 'web',
    titulo: 'Formulario en vivo',
    instrucciones: 'Pulsa Enviar con los campos vacíos: el navegador avisa solo. Añade un campo de teléfono con type="tel".',
    html: '<form>\n  <label for="nombre">Nombre</label><br />\n  <input id="nombre" required /><br /><br />\n\n  <label for="correo">Correo</label><br />\n  <input id="correo" type="email" required /><br /><br />\n\n  <p>¿Qué te gusta más?</p>\n  <input type="radio" id="html" name="gusto" />\n  <label for="html">HTML</label>\n  <input type="radio" id="css" name="gusto" />\n  <label for="css">CSS</label><br /><br />\n\n  <button type="submit">Enviar</button>\n</form>',
  },
  ejercicios: [
    {
      id: 'html-semantica-1',
      tipo: 'practica',
      titulo: 'De divs a semántica',
      enunciado: 'Convierte una página hecha solo con divs en una página semántica: `<div class="cabecera">`, `<div class="menu">`, `<div class="contenido">` y `<div class="pie">`.',
      pasos: ['Cambia la cabecera por `<header>`.', 'El menú, dentro de la cabecera, por `<nav>`.', 'El contenido por `<main>` con dos `<section>` y su h2.', 'El pie por `<footer>`.'],
      pista: 'Pregúntate de cada caja: ¿qué es? La respuesta te dice la etiqueta.',
      solucion: { lenguaje: 'html', contenido: '<header>\n  <nav>…</nav>\n</header>\n<main>\n  <section><h2>Sobre mí</h2></section>\n  <section><h2>Proyectos</h2></section>\n</main>\n<footer>…</footer>' },
    },
    {
      id: 'html-semantica-2',
      tipo: 'practica',
      titulo: 'Formulario de registro',
      enunciado: 'Crea un formulario de registro con nombre, correo, contraseña (mínimo 8 caracteres) y un checkbox obligatorio para aceptar las condiciones.',
      pasos: ['Crea el `<form>` y los 3 campos con su label (for e id).', 'Usa los type correctos: text, email y password.', 'Añade `minlength="8"` a la contraseña.', 'Añade el checkbox con `required` y un botón submit. Pruébalo vacío.'],
      pista: 'Un checkbox con required obliga a marcarlo antes de enviar.',
      solucion: { lenguaje: 'html', contenido: '<form>\n  <label for="n">Nombre</label>\n  <input id="n" type="text" required />\n  <label for="e">Correo</label>\n  <input id="e" type="email" required />\n  <label for="p">Contraseña</label>\n  <input id="p" type="password" minlength="8" required />\n  <input id="c" type="checkbox" required />\n  <label for="c">Acepto las condiciones</label>\n  <button type="submit">Registrarme</button>\n</form>' },
    },
    {
      id: 'html-semantica-3',
      tipo: 'reto',
      titulo: 'Reto: la web de una cafetería',
      enunciado: 'Maqueta solo con HTML semántico la portada de una cafetería: cabecera con menú, sección de cafés (3 article con imagen, nombre y precio), formulario de reserva (nombre, fecha, personas) y pie.',
      pasos: ['Esqueleto: header con nav, main y footer.', 'Una `<section>` «Nuestros cafés» con 3 `<article>`: img con alt, h3 y precio.', 'Otra `<section>` «Reserva» con un form: nombre (text), fecha (date) y personas (number, min 1 y max 8).', 'Pie con la dirección y un enlace a Instagram.', 'Valida tu HTML pegándolo en validator.w3.org.'],
      pista: 'Es la base del proyecto «Café de altura» del bootcamp: luego le darás estilo en el bloque de CSS.',
      solucion: { lenguaje: 'html', contenido: '<header><nav><a href="#cafes">Cafés</a> <a href="#reserva">Reserva</a></nav></header>\n<main>\n  <section id="cafes">\n    <h2>Nuestros cafés</h2>\n    <article>\n      <img src="img/etiopia.jpg" alt="Taza de café de Etiopía" />\n      <h3>Etiopía</h3>\n      <p>4,50 €</p>\n    </article>\n  </section>\n  <section id="reserva">\n    <h2>Reserva</h2>\n    <form>\n      <label for="nombre">Nombre</label>\n      <input id="nombre" required />\n      <label for="fecha">Fecha</label>\n      <input id="fecha" type="date" required />\n      <label for="personas">Personas</label>\n      <input id="personas" type="number" min="1" max="8" />\n      <button type="submit">Reservar</button>\n    </form>\n  </section>\n</main>\n<footer>Calle del Café, 1 · <a href="https://instagram.com">Instagram</a></footer>' },
    },
  ],
};
