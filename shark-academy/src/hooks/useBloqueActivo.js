import { useSearchParams } from 'react-router-dom';
import { leccionesDe, useBloques } from './useCurso.js';

/** El bloque elegido en las pestañas, guardado en la URL (?bloque=html) para poder compartirlo */
export function useBloqueActivo() {
  const [params, setParams] = useSearchParams();
  const disponibles = useBloques().filter((b) => leccionesDe(b.id).length > 0);
  const bloque = disponibles.find((b) => b.id === params.get('bloque')) ?? disponibles[0];
  const elegir = (id) => setParams({ bloque: id }, { replace: true });
  return { bloque, disponibles, lecciones: leccionesDe(bloque.id), elegir };
}
