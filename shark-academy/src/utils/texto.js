/* Texto con formato sencillo: `código`, **negrita** y *cursiva* dentro de una frase. Función pura. */

/** Parte un texto en trozos: [{ tipo: 'texto' | 'codigo' | 'negrita' | 'cursiva', texto }] */
export function trocear(texto) {
  return texto
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/)
    .filter(Boolean)
    .map((trozo) => {
      if (trozo.startsWith('`')) return { tipo: 'codigo', texto: trozo.slice(1, -1) };
      if (trozo.startsWith('**')) return { tipo: 'negrita', texto: trozo.slice(2, -2) };
      if (trozo.length > 2 && trozo.startsWith('*') && trozo.endsWith('*')) return { tipo: 'cursiva', texto: trozo.slice(1, -1) };
      return { tipo: 'texto', texto: trozo };
    });
}
