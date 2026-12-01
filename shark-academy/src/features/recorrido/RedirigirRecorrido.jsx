import { Navigate } from 'react-router-dom';
import { useLecciones } from '../../hooks/useCurso.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { dondeLoDejaste, rutaPaso } from '../../utils/recorrido.js';

/** /recorrido te lleva directo al primer paso que aún no has hecho */
export default function RedirigirRecorrido() {
  const { hechos } = useProgreso();
  return <Navigate to={rutaPaso(dondeLoDejaste(useLecciones(), hechos))} replace />;
}
