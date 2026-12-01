/* Lección: qué es HTML, etiquetas y atributos, estructura del documento, títulos y párrafos. */
export default {
  id: 'html-estructura',
  bloque: 'html',
  titulo: 'HTML: el esqueleto de la web',
  pieza: 'etiqueta-html',
  objetivo: 'Escribir una página HTML válida desde cero y entender cada línea de su estructura.',
  teoria: [
    {
      concepto: 'Qué es HTML',
      texto: [
        'HTML (*HyperText Markup Language*) no es un lenguaje de programación: es un lenguaje de **marcado**. Sirve para decirle al navegador **qué es** cada cosa: esto es un título, esto un párrafo, esto un enlace.',
        'Una web tiene tres capas: **HTML** es el esqueleto (el contenido), **CSS** la piel (el aspecto) y **JavaScript** los músculos (el comportamiento).',
      ],
    },
    {
      concepto: 'Etiquetas, elementos y atributos',
      texto: [
        'Una **etiqueta** va entre `<` y `>`. Casi todas se abren y se cierran: `<p>` … `</p>`. Todo junto (apertura, contenido y cierre) forma un **elemento**.',
        'Los **atributos** dan información extra y van en la etiqueta de apertura: `nombre="valor"`.',
      ],
      puntos: ['Algunas etiquetas no tienen cierre porque no llevan contenido: `<img>`, `<br>`, `<input>`, `<meta>`.', 'Las etiquetas se anidan como cajas: la que se abre dentro se cierra dentro.'],
      codigo: { lenguaje: 'html', contenido: '<p class="intro">Hola, soy un párrafo.</p>\n<!--  etiqueta  atributo     contenido      cierre  -->' },
    },
    {
      concepto: 'La estructura de toda página',
      texto: ['Todas las páginas HTML comparten el mismo esqueleto. En VS Code lo escribes con `!` + Tab:'],
      puntos: [
        '`<!DOCTYPE html>`: dice que es HTML moderno.',
        '`<html lang="es">`: la raíz; el idioma ayuda a los lectores de pantalla y a Google.',
        '`<head>`: información que no se ve: codificación (`charset`), adaptación al móvil (`viewport`) y el `<title>` de la pestaña.',
        '`<body>`: todo lo que sí se ve.',
      ],
      codigo: { lenguaje: 'html', contenido: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Mi primera web</title>\n  </head>\n  <body>\n    <h1>Hola, mundo</h1>\n  </body>\n</html>' },
    },
    {
      concepto: 'Títulos, párrafos y comentarios',
      texto: [
        'Hay seis niveles de título, de `<h1>` (el más importante) a `<h6>`. Úsalos por **importancia**, no por tamaño: el tamaño se cambia luego con CSS.',
        '`<p>` es un párrafo. `<strong>` marca algo importante y `<em>` le da énfasis. Los comentarios `<!-- ... -->` no se ven en la página.',
      ],
      puntos: ['Un solo `<h1>` por página: el tema principal.', 'No te saltes niveles: después de h2 viene h3, no h5.'],
    },
  ],
  ejemplo: {
    titulo: 'Una ficha de presentación',
    texto: 'Página completa con su estructura, un título principal, dos secciones con h2 y párrafos con texto destacado.',
    codigo: {
      lenguaje: 'html',
      contenido: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="UTF-8" />\n    <title>Oscar Rodríguez</title>\n  </head>\n  <body>\n    <!-- Tema principal: un solo h1 -->\n    <h1>Oscar Rodríguez</h1>\n    <p>Desarrollador <strong>frontend</strong> en formación.</p>\n\n    <h2>Qué estoy aprendiendo</h2>\n    <p>HTML, CSS, JavaScript y <em>React</em>.</p>\n\n    <h2>Mi meta</h2>\n    <p>Trabajar como programador web.</p>\n  </body>\n</html>',
    },
    explicacion: ['El `<title>` es el texto de la pestaña del navegador.', 'Un h1 para el nombre y h2 para cada sección.', '`<strong>` y `<em>` dan significado, no solo estilo.', 'El comentario explica una decisión y no se ve en la página.'],
  },
  demo: {
    tipo: 'web',
    titulo: 'Editor en vivo',
    instrucciones: 'Cambia el código: el resultado se actualiza solo. Prueba a añadir un h2 y otro párrafo.',
    html: '<h1>Mi primera web</h1>\n<p>Escribo HTML y lo veo <strong>al momento</strong>.</p>\n<!-- Añade aquí un h2 y un párrafo -->',
  },
  ejercicios: [
    {
      id: 'html-estructura-1',
      tipo: 'practica',
      titulo: 'Tu página desde cero',
      enunciado: 'Crea un index.html con la estructura completa escrita a mano (sin Emmet) y un título y un párrafo.',
      pasos: ['Crea la carpeta `html-basico` y el archivo `index.html`.', 'Escribe a mano DOCTYPE, html, head (charset y title) y body.', 'Dentro del body pon un `<h1>` y un `<p>`.', 'Ábrelo en el navegador (doble clic en el archivo) y comprueba el título de la pestaña.'],
      pista: 'Escribirlo a mano una vez te ayuda a entender lo que Emmet hace por ti.',
      solucion: { lenguaje: 'html', contenido: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="UTF-8" />\n    <title>HTML básico</title>\n  </head>\n  <body>\n    <h1>Aprendiendo HTML</h1>\n    <p>Esta es mi primera página.</p>\n  </body>\n</html>' },
    },
    {
      id: 'html-estructura-2',
      tipo: 'practica',
      titulo: 'Jerarquía de títulos',
      enunciado: 'Haz una receta con un h1 para el plato, h2 para «Ingredientes» y «Preparación» y h3 para los pasos.',
      pasos: ['Pon el nombre del plato en el `<h1>`.', 'Crea dos `<h2>`: Ingredientes y Preparación.', 'Dentro de Preparación, pon tres `<h3>` (Paso 1, 2 y 3) con un párrafo cada uno.', 'Marca con `<strong>` el ingrediente más importante.'],
      pista: 'Si quitas los estilos, la jerarquía de títulos tiene que bastar para entender la página.',
      solucion: { lenguaje: 'html', contenido: '<h1>Gallo pinto</h1>\n<h2>Ingredientes</h2>\n<p><strong>Arroz</strong>, frijoles rojos, cebolla y ajo.</p>\n<h2>Preparación</h2>\n<h3>Paso 1</h3>\n<p>Sofríe la cebolla y el ajo.</p>\n<h3>Paso 2</h3>\n<p>Añade los frijoles con su caldo.</p>\n<h3>Paso 3</h3>\n<p>Mezcla con el arroz y sirve.</p>' },
    },
    {
      id: 'html-estructura-3',
      tipo: 'reto',
      titulo: 'Reto: encuentra los errores',
      enunciado: 'Este código tiene 5 errores. Encuéntralos y corrígelos: `<html><head><title>Web</title><body><h1>Hola</h2><p>Texto<p></body></html>`.',
      pasos: ['Revisa que cada etiqueta que se abre se cierre.', 'Comprueba que el cierre coincide con la apertura (h1 con h1).', 'Busca la etiqueta que falta entre head y body.', 'Añade lo que le falta al principio del documento y al `<html>`.'],
      pista: 'Faltan: el DOCTYPE, el idioma, el cierre de head; y hay un cierre equivocado y un párrafo mal cerrado.',
      solucion: { lenguaje: 'html', contenido: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <title>Web</title>\n  </head>\n  <body>\n    <h1>Hola</h1>\n    <p>Texto</p>\n  </body>\n</html>' },
    },
  ],
};
