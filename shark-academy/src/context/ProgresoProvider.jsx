import { useMemo } from 'react';
import { CLAVE_PROGRESO } from '../data/marca.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { ProgresoContext } from './contextos.js';

/** Guarda en el navegador cada paso y cada ejercicio hecho: { 'clave': true } */
export default function ProgresoProvider({ children }) {
  const [hechos, setHechos] = useLocalStorage(CLAVE_PROGRESO, {});

  const valor = useMemo(
    () => ({
      hechos,
      marcar: (clave) => setHechos((h) => (h[clave] ? h : { ...h, [clave]: true })),
      alternar: (clave) =>
        setHechos((h) => {
          const { [clave]: estaba, ...resto } = h;
          return estaba ? resto : { ...h, [clave]: true };
        }),
    }),
    [hechos, setHechos],
  );

  return <ProgresoContext.Provider value={valor}>{children}</ProgresoContext.Provider>;
}
