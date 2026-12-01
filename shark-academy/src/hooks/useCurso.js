import { BLOQUES } from '../data/bloques.js';
import { LECCIONES } from '../data/lecciones/index.js';
import { MARCA } from '../data/marca.js';
import { MENU } from '../data/menu.js';

/*
 * Puerta única al contenido del curso (principio D de SOLID):
 * las pantallas piden los datos aquí y nunca importan data/ directamente.
 */
export const useMarca = () => MARCA;
export const useMenu = () => MENU;
export const useBloques = () => BLOQUES;
export const useLecciones = () => LECCIONES;

/** Una lección por su id (o null si no existe) */
export const useLeccion = (id) => LECCIONES.find((l) => l.id === id) ?? null;

/** Las lecciones de un bloque, en orden */
export const leccionesDe = (bloqueId) => LECCIONES.filter((l) => l.bloque === bloqueId);

/** El bloque de una lección */
export const bloqueDe = (leccion) => BLOQUES.find((b) => b.id === leccion.bloque);
