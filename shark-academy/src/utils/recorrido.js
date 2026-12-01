/* El recorrido: los pasos de cada lección, su clave de progreso y cómo moverse entre ellos. Funciones puras. */

/** Clave de progreso de un ejercicio (la misma en el Recorrido y en Ejercicios) */
export const claveEjercicio = (id) => `ej:${id}`;

/** Los pasos de una lección en orden: un concepto por paso, el ejemplo, la demo y cada ejercicio */
export function pasosDe(leccion) {
  const pasos = [
    ...leccion.teoria.map((concepto, indice) => ({ tipo: 'teoria', titulo: concepto.concepto, indice })),
    { tipo: 'ejemplo', titulo: leccion.ejemplo.titulo },
    ...(leccion.demo ? [{ tipo: 'demo', titulo: leccion.demo.titulo }] : []),
    ...leccion.ejercicios.map((ejercicio) => ({ tipo: 'ejercicio', titulo: ejercicio.titulo, ejercicio })),
  ];
  return pasos.map((p, i) => ({
    ...p,
    numero: i + 1,
    clave: p.tipo === 'ejercicio' ? claveEjercicio(p.ejercicio.id) : `${leccion.id}:${i + 1}`,
  }));
}

/** Cuántos pasos llevas hechos de unas lecciones: { hechos, total, porcentaje } */
export function progreso(lecciones, hechos) {
  const claves = lecciones.flatMap((l) => pasosDe(l).map((p) => p.clave));
  const n = claves.filter((c) => hechos[c]).length;
  return { hechos: n, total: claves.length, porcentaje: claves.length ? Math.round((n / claves.length) * 100) : 0 };
}

/** Todo el recorrido en una lista plana: [{ leccionId, numero, clave }] */
export const recorridoCompleto = (lecciones) =>
  lecciones.flatMap((l) => pasosDe(l).map((p) => ({ leccionId: l.id, numero: p.numero, clave: p.clave })));

/** Dónde lo dejaste: el primer paso sin hacer (o el último si ya lo has hecho todo) */
export function dondeLoDejaste(lecciones, hechos) {
  const todos = recorridoCompleto(lecciones);
  return todos.find((p) => !hechos[p.clave]) ?? todos.at(-1);
}

/** El paso anterior y el siguiente, saltando a la lección de al lado si hace falta */
export function vecinos(lecciones, leccionId, numero) {
  const todos = recorridoCompleto(lecciones);
  const i = todos.findIndex((p) => p.leccionId === leccionId && p.numero === numero);
  if (i === -1) return { anterior: null, siguiente: null };
  return { anterior: todos[i - 1] ?? null, siguiente: todos[i + 1] ?? null };
}

export const rutaPaso = (paso) => `/recorrido/${paso.leccionId}/${paso.numero}`;
