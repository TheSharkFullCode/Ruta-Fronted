import { describe, expect, it } from 'vitest';
import { trocear } from './texto.js';

describe('texto con formato', () => {
  it('separa el código y la negrita del texto normal', () => {
    expect(trocear('Usa `pwd` para saber **dónde estás**.')).toEqual([
      { tipo: 'texto', texto: 'Usa ' },
      { tipo: 'codigo', texto: 'pwd' },
      { tipo: 'texto', texto: ' para saber ' },
      { tipo: 'negrita', texto: 'dónde estás' },
      { tipo: 'texto', texto: '.' },
    ]);
    expect(trocear('HTML (*HyperText*) y 2 * 3')).toEqual([
      { tipo: 'texto', texto: 'HTML (' },
      { tipo: 'cursiva', texto: 'HyperText' },
      { tipo: 'texto', texto: ') y 2 * 3' },
    ]);
    expect(trocear('Sin formato')).toEqual([{ tipo: 'texto', texto: 'Sin formato' }]);
  });
});
