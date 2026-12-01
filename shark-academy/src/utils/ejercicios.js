/* Ejercicios reunidos: cuántos llevas y filtro por estado. Funciones puras. */
import { claveEjercicio } from './recorrido.js';

const deLecciones = (lecciones) => lecciones.flatMap((l) => l.ejercicios);

/** Cuántos ejercicios has hecho de unas lecciones: { hechos, total, porcentaje } */
export function progresoEjercicios(lecciones, hechos) {
  const todos = deLecciones(lecciones);
  const n = todos.filter((e) => hechos[claveEjercicio(e.id)]).length;
  return { hechos: n, total: todos.length, porcentaje: todos.length ? Math.round((n / todos.length) * 100) : 0 };
}

/** Filtra los ejercicios de una lección: 'todos' | 'pendientes' | 'hechos' */
export function filtrarEjercicios(ejercicios, filtro, hechos) {
  if (filtro === 'todos') return ejercicios;
  return ejercicios.filter((e) => Boolean(hechos[claveEjercicio(e.id)]) === (filtro === 'hechos'));
}
