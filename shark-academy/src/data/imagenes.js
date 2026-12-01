/* Catálogo único de ilustraciones: los componentes piden la imagen por nombre, nunca por ruta. */
const PIEZAS = {
  tiburon: 'Tiburón blanco con la boca abierta y un birrete, la mascota de Shark Academy',
  terminal: 'Ventana de terminal con un comando',
  'rama-git': 'Ramas de Git que se separan y se unen',
  'etiqueta-html': 'Escudo naranja con una etiqueta HTML',
  'paleta-css': 'Paleta de pintor con colores',
  'llaves-js': 'Llaves de código sobre fondo amarillo',
  'base-datos': 'Base de datos verde',
  atomo: 'Átomo, símbolo de React',
  cohete: 'Cohete despegando',
  trofeo: 'Trofeo dorado',
  birrete: 'Birrete de graduación',
  libro: 'Libro abierto',
  lapiz: 'Lápiz',
  lupa: 'Lupa',
  pizarra: 'Pizarra con código',
  portatil: 'Portátil con código',
  'bandera-meta': 'Bandera de meta',
  mapa: 'Mapa con un camino',
  llave: 'Llave',
  'candado-cerrado': 'Candado cerrado',
  'candado-abierto': 'Candado abierto',
  bombilla: 'Bombilla encendida',
  'cerebro-bombilla': 'Cerebro con bombilla',
  'montana-escalera': 'Escalera hacia la cima de una montaña',
  fuego: 'Llama de fuego',
  interrogantes: 'Signos de interrogación',
  bloques: 'Bloques de construcción',
  numeros: 'Números',
};

export function buscarPieza(nombre) {
  const alt = PIEZAS[nombre];
  return alt ? { src: `/ilustraciones/piezas/${nombre}.svg`, alt } : null;
}
