# 🏗️ Arquitectura · Shark Academy

<p align="center">
  <img src="../public/ilustraciones/piezas/bloques.svg" width="80" alt="" />
  <img src="../public/ilustraciones/piezas/atomo.svg" width="70" alt="" />
</p>

## 🌳 Árbol comentado
```
shark-academy/
├── index.html                 ← lang="es", título, descripción y fuentes (Space Grotesk, Inter, JetBrains Mono)
├── vite.config.js             ← puerto fijo 5180
├── public/ilustraciones/piezas/  ← SVG 160×160 propios (tiburón, terminal, rama-git…)
└── src/
    ├── main.jsx               ← BrowserRouter + ProgresoProvider + App
    ├── App.jsx                ← rutas con lazy(): Inicio al momento, el resto al visitarlo
    ├── index.css              ← solo @import de styles/
    ├── styles/                ← tokens (colores, tipografía, medidas, código), colores por data-color, base, botones, animaciones
    ├── data/
    │   ├── marca.js · menu.js · imagenes.js · bloques.js
    │   ├── lecciones/index.js ← orden del recorrido
    │   ├── lecciones/terminal/ · git/ · html/  ← una lección por archivo
    │   └── curso.test.js      ← vigila que el contenido esté completo
    ├── utils/
    │   ├── recorrido.js       ← pasosDe, progreso, dondeLoDejaste, vecinos, rutaPaso
    │   ├── ejercicios.js      ← progresoEjercicios, filtrarEjercicios
    │   ├── terminal.js        ← normalizar, ejecutar, cumpleMision
    │   ├── texto.js           ← trocear (código, negrita y cursiva)
    │   └── almacen.js         ← leer y guardar en localStorage sin romperse
    ├── context/               ← ProgresoContext + ProgresoProvider
    ├── hooks/                 ← useCurso, useProgreso, useBloqueActivo, useTerminal, useLocalStorage, useScrollArriba, useFlechasTeclado
    ├── components/
    │   ├── layout/            ← Layout, Cabecera, Navegacion, MenuMovil, ProgresoCabecera, Pie, Cargando
    │   ├── ui/                ← Pieza, BarraProgreso, BloqueCodigo, TextoRico, Pestanas, Pantalla
    │   └── curso/             ← Concepto, Ejemplo, Ejercicio, GuiaPasos, Demo, TerminalDemo, Misiones, EditorWeb
    ├── features/
    │   ├── inicio/            ← InicioPage, Heroe, ComoFunciona, MapaRuta, TarjetaBloque
    │   ├── recorrido/         ← RecorridoPage, RedirigirRecorrido, CabeceraLeccion, IndicePasos, ContenidoPaso, NavegacionPaso
    │   ├── teoria/            ← TeoriaPage, IndiceConceptos, LeccionTeoria
    │   └── ejercicios/        ← EjerciciosPage, BarrasEjercicios, LeccionEjercicios
    └── pages/NoEncontrada.jsx
```

## 🔄 Cómo fluye el progreso
1. `ProgresoProvider` guarda `{ clave: true }` en `localStorage` (`ra:progreso`).
2. `pasosDe(leccion)` convierte una lección en pasos con su `clave`.
3. `NavegacionPaso` llama a `marcar(clave)` al pulsar Siguiente; `LeccionEjercicios` usa `alternar`.
4. Las barras (`CabeceraLeccion`, `ProgresoCabecera`, `TarjetaBloque`, `BarrasEjercicios`) leen `hechos`
   y calculan su % con `progreso()` o `progresoEjercicios()`.

## 🧪 Las demos
- **TerminalDemo:** `useTerminal` guarda las líneas, la carpeta, la misión y lo que escribes. `ejecutar()`
  busca la respuesta del comando (sin importar mayúsculas, espacios ni comillas) y `cumpleMision()` avanza.
- **EditorWeb:** un `textarea` y un `iframe` con `srcDoc` y `sandbox` (sin scripts): el HTML se pinta al escribir.

## 📚 Conceptos de React que usa (explicados fácil)
| Concepto | Dónde | Para qué |
|---|---|---|
| Context | `ProgresoProvider` | Que cualquier componente lea y cambie el progreso sin pasar props |
| Custom hooks | `useTerminal`, `useBloqueActivo` | Sacar la lógica del componente para que solo pinte |
| `useSearchParams` | `useBloqueActivo` | Guardar el bloque elegido en la URL |
| `useParams` + `Navigate` | `RecorridoPage` | Leer la lección y el paso de la URL y redirigir si no existen |
| `lazy` + `Suspense` | `App`, `Layout` | Cargar cada sección solo cuando se visita |
| `key` para reiniciar | `RecorridoPage` | Cada paso nuevo empieza limpio (estado y animación) |
| `useId` | `GuiaPasos` | Ids únicos para unir cada checkbox con su label |

## 🧱 SOLID en este proyecto
| Principio | Cómo |
|---|---|
| **S** | Cada componente hace una cosa: `Misiones` solo pinta misiones; `useTerminal` solo lleva el estado |
| **O** | Para añadir lecciones o demos se añaden datos o un componente al mapa `DEMOS`, sin tocar el resto |
| **L** | `Concepto`, `Ejemplo` y `Ejercicio` sirven igual en el Recorrido, en Teoría y en Ejercicios |
| **I** | Cada pieza recibe solo lo que usa (`Ejercicio` recibe un ejercicio, no la lección entera) |
| **D** | Los componentes piden el contenido a `useCurso` y el progreso a `useProgreso` |
