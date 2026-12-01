# 🦈 Shark Academy · Ruta Frontend

> **De la terminal a React, paso a paso.**
> Una academia web para aprender desarrollo frontend con teoría sencilla, demos en vivo
> y ejercicios guiados, con una barra de progreso que avanza con cada paso que das.

<p align="center">
  <img src="public/ilustraciones/piezas/tiburon.svg" width="90" alt="Tiburón con birrete" />
  <img src="public/ilustraciones/piezas/terminal.svg" width="80" alt="Terminal" />
  <img src="public/ilustraciones/piezas/rama-git.svg" width="80" alt="Ramas de Git" />
  <img src="public/ilustraciones/piezas/etiqueta-html.svg" width="80" alt="HTML" />
  <img src="public/ilustraciones/piezas/paleta-css.svg" width="80" alt="CSS" />
  <img src="public/ilustraciones/piezas/llaves-js.svg" width="80" alt="JavaScript" />
  <img src="public/ilustraciones/piezas/atomo.svg" width="80" alt="React" />
  <img src="public/ilustraciones/piezas/base-datos.svg" width="80" alt="Firebase" />
</p>

## ✨ Qué es

Un curso completo de **desarrollo frontend** convertido en una web de estudio. Está organizado en
**7 bloques**, en el orden en que se aprende de verdad: Terminal y VS Code → Git y GitHub → HTML → CSS →
JavaScript → React → Backend con Firebase.

Cada lección tiene **4 partes**:

| | Parte | Qué encuentras |
|---|---|---|
| 📖 | **Teoría** | Un concepto cada vez, explicado fácil, con sus puntos clave y su código |
| 💡 | **Ejemplo** | Un caso resuelto y qué hace cada línea |
| 🧪 | **Demo en vivo** | Una **terminal de práctica con misiones** o un **editor de HTML** con el resultado al momento |
| ✍️ | **Práctica** | 2 ejercicios parecidos al ejemplo y 1 reto, cada uno con su **guía de tareas paso a paso**, una pista y la solución |

## 🧭 Las 4 secciones

| | Sección | Para qué |
|---|---|---|
| 🏠 | **Inicio** | Tu % del curso, el botón **Empezar / Continuar donde lo dejé** y el mapa de los 7 bloques |
| 🗺️ | **Recorrido** | Estudiar en orden: una sección cada vez con **Atrás** y **Siguiente**. Cada paso que completas sube tu barra |
| 📖 | **Teoría** | Toda la teoría reunida por bloque, con índice de conceptos, ejemplos y demos |
| ✍️ | **Ejercicios** | Todos los ejercicios juntos, con filtro (todos, pendientes, hechos) y su propia barra |

## 📈 Cómo se mide el progreso

- Cada concepto, ejemplo, demo y ejercicio es **un paso**.
- En el Recorrido, pulsar **Siguiente** completa el paso. Los ejercicios cuentan cuando dices **«Lo he hecho»**.
- Un ejercicio marcado en la sección Ejercicios cuenta también en el Recorrido: es el mismo progreso.
- Se guarda en tu navegador, así que al volver la web te lleva **donde lo dejaste**.

## 📚 Estado del contenido

| Bloque | Lecciones |
|---|---|
| 🖥️ Terminal y VS Code | ✅ 3 |
| 🌿 Git y GitHub | ✅ 3 |
| 🧱 HTML | ✅ 3 |
| 🎨 CSS · ⚡ JavaScript · ⚛️ React · 🔥 Firebase | 🔜 Próximamente (el plan de cada uno se ve en el mapa) |

## 🛠️ Cómo está hecha

**React 19 · Vite 8 · React Router 7 · CSS Modules con tokens · ilustraciones SVG propias · Vitest · ESLint**

```
src/
├── data/          ← el curso en JavaScript puro: bloques, lecciones, menú y catálogo de imágenes
├── utils/         ← la lógica pura con tests: recorrido, progreso, terminal, formato de texto
├── hooks/         ← useCurso, useProgreso, useTerminal, useBloqueActivo…
├── context/       ← ProgresoProvider: tu progreso guardado en el navegador
├── components/
│   ├── ui/        ← piezas sueltas: Pieza, BarraProgreso, BloqueCodigo, TextoRico, Pestanas…
│   ├── curso/     ← piezas del curso: Concepto, Ejemplo, Ejercicio, GuiaPasos, TerminalDemo, EditorWeb
│   └── layout/    ← cabecera, menú, pie
└── features/      ← una carpeta por sección: inicio, recorrido, teoria, ejercicios
```

Reglas: ✂️ ningún archivo de código pasa de 50 líneas · 🧪 la lógica es pura y tiene tests ·
🎨 colores y medidas solo con tokens · ♿ accesible con teclado y lector de pantalla · 📱 adaptada a móvil.

## 🚀 Cómo arrancarla

| Comando | Para qué |
|---|---|
| `npm install` | Solo la primera vez |
| `npm run dev` | Desarrollo en `http://localhost:5180` (siempre ese puerto: ahí vive tu progreso) |
| `npm run build` | Versión final en `dist/` |
| `npm test` | Tests de la lógica y del contenido |
| `npm run lint` | Revisar el código |

## ➕ Añadir una lección

1. Crea `src/data/lecciones/<bloque>/<nombre>.js` copiando una lección que ya exista.
2. Impórtala en `src/data/lecciones/index.js`, en su sitio del recorrido.
3. `npm test` comprueba que no falta nada (ids únicos, 2 prácticas, 1 reto, guías, pistas y soluciones).

No hace falta tocar ningún componente.

## 📄 Documentación

- 📌 [`docs/LEEME_PRIMERO.md`](docs/LEEME_PRIMERO.md): empieza aquí (también para cualquier IA).
- 🏗️ [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md): cómo está construida, archivo por archivo.
- 🗺️ [`docs/HOJA_DE_RUTA.md`](docs/HOJA_DE_RUTA.md): qué está hecho y qué viene.

---

<p align="center"><b>Oscar Rodríguez</b></p>
