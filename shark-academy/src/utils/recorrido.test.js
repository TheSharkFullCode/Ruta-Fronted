import { describe, expect, it } from 'vitest';
import { dondeLoDejaste, pasosDe, progreso, rutaPaso, vecinos } from './recorrido.js';

const leccion = (id, conDemo = true) => ({
  id,
  teoria: [{ concepto: 'Qué es' }, { concepto: 'Cómo se usa' }],
  ejemplo: { titulo: 'Ejemplo' },
  demo: conDemo ? { titulo: 'Demo' } : undefined,
  ejercicios: [{ id: `${id}-1`, titulo: 'Práctica 1' }, { id: `${id}-2`, titulo: 'Reto' }],
});
const A = leccion('a');
const B = leccion('b', false);

describe('recorrido', () => {
  it('cada concepto, el ejemplo, la demo y cada ejercicio son un paso con su clave', () => {
    const pasos = pasosDe(A);
    expect(pasos.map((p) => p.tipo)).toEqual(['teoria', 'teoria', 'ejemplo', 'demo', 'ejercicio', 'ejercicio']);
    expect(pasos.map((p) => p.clave)).toEqual(['a:1', 'a:2', 'a:3', 'a:4', 'ej:a-1', 'ej:a-2']);
    expect(pasosDe(B)).toHaveLength(5);
  });

  it('el progreso cuenta los pasos hechos de las lecciones que le pases', () => {
    const hechos = { 'a:1': true, 'a:2': true, 'ej:a-1': true, 'b:1': true };
    expect(progreso([A], hechos)).toEqual({ hechos: 3, total: 6, porcentaje: 50 });
    expect(progreso([A, B], hechos)).toEqual({ hechos: 4, total: 11, porcentaje: 36 });
    expect(progreso([], hechos).porcentaje).toBe(0);
  });

  it('te lleva a donde lo dejaste y salta de lección con anterior y siguiente', () => {
    expect(dondeLoDejaste([A, B], { 'a:1': true })).toMatchObject({ leccionId: 'a', numero: 2 });
    const final = vecinos([A, B], 'a', 6);
    expect(rutaPaso(final.siguiente)).toBe('/recorrido/b/1');
    expect(vecinos([A, B], 'b', 1).anterior).toMatchObject({ leccionId: 'a', numero: 6 });
    expect(vecinos([A, B], 'a', 1).anterior).toBeNull();
    expect(vecinos([A, B], 'x', 1)).toEqual({ anterior: null, siguiente: null });
  });
});
