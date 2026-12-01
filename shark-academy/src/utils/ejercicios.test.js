import { describe, expect, it } from 'vitest';
import { filtrarEjercicios, progresoEjercicios } from './ejercicios.js';

const lecciones = [{ ejercicios: [{ id: 'a' }, { id: 'b' }] }, { ejercicios: [{ id: 'c' }, { id: 'd' }] }];
const hechos = { 'ej:a': true, 'ej:d': true, 'leccion:1': true };

describe('ejercicios reunidos', () => {
  it('cuenta solo los ejercicios hechos', () => {
    expect(progresoEjercicios(lecciones, hechos)).toEqual({ hechos: 2, total: 4, porcentaje: 50 });
    expect(progresoEjercicios([], hechos).porcentaje).toBe(0);
  });

  it('filtra por pendientes y hechos', () => {
    const lista = lecciones[0].ejercicios;
    expect(filtrarEjercicios(lista, 'todos', hechos)).toHaveLength(2);
    expect(filtrarEjercicios(lista, 'hechos', hechos).map((e) => e.id)).toEqual(['a']);
    expect(filtrarEjercicios(lista, 'pendientes', hechos).map((e) => e.id)).toEqual(['b']);
  });
});
