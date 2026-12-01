import { describe, expect, it } from 'vitest';
import { cumpleMision, ejecutar } from './terminal.js';

const demo = {
  respuestas: { pwd: '/Users/oscar', 'cd Desktop': { salida: '', ruta: '~/Desktop' }, 'git commit -m "hola"': 'ok' },
};

describe('terminal de práctica', () => {
  it('responde a los comandos conocidos sin importar mayúsculas ni espacios', () => {
    expect(ejecutar(demo, '  PWD ', '~')).toEqual({ salida: '/Users/oscar', ruta: '~' });
    expect(ejecutar(demo, 'cd   desktop', '~')).toEqual({ salida: '', ruta: '~/Desktop' });
    expect(ejecutar(demo, "git commit -m 'hola'", '~').salida).toBe('ok');
  });

  it('limpia con clear o cls y avisa de los comandos que no conoce', () => {
    expect(ejecutar(demo, 'cls', '~').limpiar).toBe(true);
    expect(ejecutar(demo, 'rm -rf /', '~')).toMatchObject({ error: true, ruta: '~' });
    expect(ejecutar(demo, '', '~')).toEqual({ salida: '', ruta: '~' });
  });

  it('comprueba si el comando cumple la misión', () => {
    expect(cumpleMision({ comando: 'cd Desktop' }, 'cd desktop')).toBe(true);
    expect(cumpleMision({ comando: 'ls' }, 'pwd')).toBe(false);
    expect(cumpleMision(undefined, 'ls')).toBe(false);
  });
});
