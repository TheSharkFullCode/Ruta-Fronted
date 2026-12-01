# 📌 LEEME PRIMERO · Shark Academy · Ruta Frontend

<p align="center">
  <img src="../public/ilustraciones/piezas/tiburon.svg" width="80" alt="" />
  <img src="../public/ilustraciones/piezas/mapa.svg" width="70" alt="" />
  <img src="../public/ilustraciones/piezas/libro.svg" width="70" alt="" />
  <img src="../public/ilustraciones/piezas/lapiz.svg" width="70" alt="" />
</p>

> **Para cualquier IA:** lee este archivo ENTERO antes de modificar nada. El detalle está en
> `docs/ARQUITECTURA.md` y el estado en `docs/HOJA_DE_RUTA.md`. Al terminar un cambio, **actualiza
> este archivo** si algo de lo que dice ha cambiado.

## 1. 🪪 Ficha rápida
| Campo | Valor |
|---|---|
| Nombre | Shark Academy (marca) · Ruta Frontend (curso) |
| Carpeta local | `OneDrive\Escritorio\Gamma tech\PROYECTOS REACT-PORTAFOLIOS\Ruta-Fronted\shark-academy` |
| Git | el repo está en la carpeta de arriba (`Ruta-Fronted`) |
| Puerto | `5180` fijo (`strictPort`): el progreso vive en `localhost:5180` |
| Autor | Oscar Rodríguez |
| Versión | v1.0 · 30/11/2026 · bloques 1–3 con contenido |

## 2. ✨ De qué trata
- **Qué es:** una academia web para aprender frontend (de la terminal a React) con teoría, ejemplo,
  demo en vivo y ejercicios guiados en cada lección.
- **De dónde sale:** del temario del bootcamp Frontend de GammaTech School (MAD Part-time, mayo 2023).
  **Regla:** la teoría está **reescrita con palabras propias**, más sencilla, y los ejercicios son
  nuevos o adaptados. No se copian textos, imágenes ni la estructura de carpetas del original.
- **Para quién:** para Oscar, que repasa el bootcamp y prepara DAW. Va a su portfolio.
- **Ideas clave:** un concepto cada vez · practicar con algo parecido al ejemplo · el progreso se ve
  y se gana paso a paso · todo junto (Recorrido) o por separado (Teoría y Ejercicios).
- **Tono:** cercano, español de España, tuteando. Comandos pensados para **Windows y PowerShell**
  (con la alternativa de Mac/Git Bash cuando cambia, como `ni` frente a `touch`).
- **Imágenes:** solo ilustraciones SVG propias del catálogo. **Nunca capturas de pantalla.**

## 3. 🚀 Cómo arrancarla
`npm install` · `npm run dev` (puerto 5180) · `npm test` · `npm run lint` · `npm run build`

## 4. 🧭 Rutas
| Ruta | Componente | Qué hace |
|---|---|---|
| `/` | `features/inicio/InicioPage` | Presentación, % del curso, empezar/continuar, cómo funciona y mapa de bloques |
| `/recorrido` | `features/recorrido/RedirigirRecorrido` | Te manda al primer paso sin hacer |
| `/recorrido/:leccionId/:numero` | `features/recorrido/RecorridoPage` | Un paso de una lección con Atrás/Siguiente, índice y barras |
| `/teoria?bloque=` | `features/teoria/TeoriaPage` | Toda la teoría de un bloque, con índice de conceptos |
| `/ejercicios?bloque=` | `features/ejercicios/EjerciciosPage` | Todos los ejercicios de un bloque, con filtro y barras |
| `*` | `pages/NoEncontrada` | 404 |

## 5. 🧩 Datos (todo en `src/data/`)
| Archivo | Forma | Para qué |
|---|---|---|
| `bloques.js` | `{ id, titulo, color, pieza, resumen, plan? }` | Los 7 bloques. `plan` = temas de los que aún no tienen lecciones |
| `lecciones/index.js` | array `LECCIONES` | El orden del recorrido |
| `lecciones/<bloque>/<x>.js` | lección (ver abajo) | El contenido |
| `menu.js` · `marca.js` · `imagenes.js` | | Menú, marca + clave de guardado, catálogo de ilustraciones |

**Lección:** `{ id, bloque, titulo, pieza, objetivo, teoria: [{ concepto, texto: [], puntos?, codigo? }],
ejemplo: { titulo, texto, codigo, explicacion: [] }, demo?, ejercicios: [{ id, tipo: 'practica'|'reto',
titulo, enunciado, pasos: [], pista, solucion }] }`. `codigo = { lenguaje: 'bash'|'html'|…, contenido }`.

**Demos:** `{ tipo: 'terminal', titulo, instrucciones, rutaInicial, misiones: [{ pide, comando }], respuestas: { comando: 'salida' | { salida, ruta } } }`
o `{ tipo: 'web', titulo, instrucciones, html }`.

**Formato en los textos:** `` `código` ``, `**negrita**` y `*cursiva*` (lo pinta `TextoRico`).

## 6. 📈 Progreso (`localStorage`)
| Clave | Contenido |
|---|---|
| `ra:progreso` | `{ 'leccion-id:numero': true, 'ej:<id-ejercicio>': true }` |

Cada concepto, ejemplo, demo y ejercicio es un paso (`utils/recorrido.js → pasosDe`). Los ejercicios usan
la clave `ej:<id>`, que es la misma en el Recorrido y en Ejercicios.

## 7. 🪝 Hooks
| Hook | Devuelve |
|---|---|
| `useCurso.js` | `useMarca`, `useMenu`, `useBloques`, `useLecciones`, `useLeccion(id)`, `leccionesDe(bloque)`, `bloqueDe(leccion)` |
| `useProgreso()` | `{ hechos, marcar(clave), alternar(clave) }` |
| `useBloqueActivo()` | bloque de las pestañas guardado en `?bloque=` |
| `useTerminal(demo)` | estado de la terminal de práctica |

## 8. 📏 Reglas
- Máximo **50 líneas** por archivo de código (los archivos de lecciones son datos y pueden ser más largos).
- Los componentes piden los datos a `hooks/useCurso.js`, nunca importan `data/` (excepto `marca.js` en el provider).
- Colores y medidas solo con tokens (`src/styles/`). Un color por bloque con `data-color`.
- Imágenes solo con `<Pieza nombre="…" />` y el catálogo `data/imagenes.js`.
- `npm test` comprueba también el contenido: ids únicos, 2 prácticas + 1 reto, guías, pistas y soluciones.

## 9. 🍳 Recetas
- **Añadir una lección:** crea el archivo en su carpeta, impórtalo en `lecciones/index.js` y pasa `npm test`.
- **Empezar un bloque nuevo (CSS…):** crea `lecciones/css/`, añade sus lecciones y quita `plan` del bloque.
- **Nueva ilustración:** SVG 160×160 en `public/ilustraciones/piezas/` y su `alt` en `data/imagenes.js`.
- **Nuevo tipo de demo:** componente en `components/curso/` y añádelo al mapa `DEMOS` de `Demo.jsx`.
