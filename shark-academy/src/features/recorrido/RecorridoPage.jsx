import { Navigate, useParams } from 'react-router-dom';
import { bloqueDe, useLeccion, useLecciones } from '../../hooks/useCurso.js';
import { pasosDe, vecinos } from '../../utils/recorrido.js';
import CabeceraLeccion from './CabeceraLeccion.jsx';
import ContenidoPaso from './ContenidoPaso.jsx';
import IndicePasos from './IndicePasos.jsx';
import NavegacionPaso from './NavegacionPaso.jsx';
import styles from './Recorrido.module.css';

/** El recorrido guiado: una sección cada vez (teoría, ejemplo, demo y ejercicios) con Atrás y Siguiente */
export default function RecorridoPage() {
  const { leccionId, numero } = useParams();
  const lecciones = useLecciones();
  const leccion = useLeccion(leccionId);
  const pasos = leccion ? pasosDe(leccion) : [];
  const paso = pasos[Number(numero) - 1];
  if (!paso) return <Navigate to="/recorrido" replace />;
  const { anterior, siguiente } = vecinos(lecciones, leccion.id, paso.numero);
  const bloque = bloqueDe(leccion);

  return (
    <div className={`contenedor ${styles.recorrido}`} data-color={bloque.color}>
      <CabeceraLeccion leccion={leccion} bloque={bloque} />
      <div className={styles.cuerpo}>
        <IndicePasos leccion={leccion} pasos={pasos} actual={paso.numero} />
        <section key={paso.clave} className={`aparecer ${styles.paso}`} aria-labelledby="titulo-paso">
          <ContenidoPaso leccion={leccion} paso={paso} total={pasos.length} />
          <NavegacionPaso paso={paso} anterior={anterior} siguiente={siguiente} />
        </section>
      </div>
    </div>
  );
}
