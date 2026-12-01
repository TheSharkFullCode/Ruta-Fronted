/* Terminal de práctica: entiende lo que escribes, responde y comprueba la misión. Funciones puras. */

/** Igual escribas con mayúsculas, espacios de más o comillas simples, cuenta lo mismo */
export const normalizar = (comando) => comando.trim().replace(/\s+/g, ' ').replace(/'/g, '"').toLowerCase();

/** Ejecuta un comando de la demo: { salida, ruta, limpiar?, error? } */
export function ejecutar(demo, comando, ruta) {
  const orden = normalizar(comando);
  if (orden === '') return { salida: '', ruta };
  if (orden === 'clear' || orden === 'cls') return { salida: '', ruta, limpiar: true };
  const encontrada = Object.entries(demo.respuestas).find(([clave]) => normalizar(clave) === orden);
  if (!encontrada) return { salida: `«${comando.trim()}» no está en esta práctica. Lee la misión y vuelve a probar.`, ruta, error: true };
  const respuesta = encontrada[1];
  if (typeof respuesta === 'string') return { salida: respuesta, ruta };
  return { salida: respuesta.salida, ruta: respuesta.ruta ?? ruta };
}

/** ¿Este comando cumple la misión? */
export const cumpleMision = (mision, comando) => Boolean(mision) && normalizar(mision.comando) === normalizar(comando);
