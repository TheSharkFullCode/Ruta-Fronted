import { describe, expect, it } from 'vitest';
import { BLOQUES } from './bloques.js';
import { LECCIONES } from './lecciones/index.js';
import { buscarPieza } from './imagenes.js';

const ejercicios = LECCIONES.flatMap((l) => l.ejercicios);

describe('contenido del curso', () => {
  it('cada lección tiene id único, un bloque que existe y una ilustración del catálogo', () => {
    expect(new Set(LECCIONES.map((l) => l.id)).size).toBe(LECCIONES.length);
    for (const l of LECCIONES) {
      expect(BLOQUES.some((b) => b.id === l.bloque)).toBe(true);
      expect(buscarPieza(l.pieza)).not.toBeNull();
    }
    for (const b of BLOQUES) expect(buscarPieza(b.pieza)).not.toBeNull();
  });

  it('cada lección trae teoría, ejemplo y al menos 2 prácticas y 1 reto', () => {
    for (const l of LECCIONES) {
      expect(l.teoria.length).toBeGreaterThanOrEqual(3);
      expect(l.ejemplo.codigo.contenido.length).toBeGreaterThan(0);
      expect(l.ejercicios.filter((e) => e.tipo === 'practica').length).toBeGreaterThanOrEqual(2);
      expect(l.ejercicios.some((e) => e.tipo === 'reto')).toBe(true);
    }
  });

  it('cada ejercicio tiene id único, guía paso a paso, pista y solución', () => {
    expect(new Set(ejercicios.map((e) => e.id)).size).toBe(ejercicios.length);
    for (const e of ejercicios) {
      expect(e.pasos.length).toBeGreaterThanOrEqual(3);
      expect(e.pista).toBeTruthy();
      expect(e.solucion.contenido).toBeTruthy();
    }
  });

  it('las misiones de cada terminal tienen respuesta', () => {
    const demos = LECCIONES.map((l) => l.demo).filter((d) => d?.tipo === 'terminal');
    for (const d of demos) {
      const claves = Object.keys(d.respuestas).map((k) => k.toLowerCase());
      for (const m of d.misiones) expect(claves).toContain(m.comando.toLowerCase());
    }
  });
});
