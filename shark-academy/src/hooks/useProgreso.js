import { useContext } from 'react';
import { ProgresoContext } from '../context/contextos.js';

/** Tu progreso desde cualquier componente: { hechos, marcar, alternar } */
export function useProgreso() {
  const progreso = useContext(ProgresoContext);
  if (!progreso) throw new Error('useProgreso necesita estar dentro de <ProgresoProvider>');
  return progreso;
}
