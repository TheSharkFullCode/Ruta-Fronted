import { Link } from 'react-router-dom';
import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { leccionesDe } from '../../hooks/useCurso.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { progreso } from '../../utils/recorrido.js';
import styles from './TarjetaBloque.module.css';

/** Un bloque del mapa: su progreso y sus lecciones, o «Próximamente» con lo que traerá */
export default function TarjetaBloque({ bloque, numero }) {
  const { hechos } = useProgreso();
  const lecciones = leccionesDe(bloque.id);
  const p = progreso(lecciones, hechos);
  const listo = lecciones.length > 0;

  return (
    <li className={`${styles.tarjeta} ${listo ? '' : styles.pronto}`} data-color={bloque.color}>
      <div className={styles.cabeza}>
        <Pieza nombre={bloque.pieza} tam="md" decorativa />
        <div>
          <span className={styles.numero}>Bloque {numero}</span>
          <h3>{bloque.titulo}</h3>
        </div>
        {listo ? <strong className={styles.porcentaje}>{p.porcentaje} %</strong> : <span className={styles.etiqueta}>Próximamente</span>}
      </div>
      <p className="nota">{bloque.resumen}</p>
      {listo && <BarraProgreso valor={p.porcentaje} etiqueta={`Progreso de ${bloque.titulo}`} cumplida={p.porcentaje === 100} />}
      <ul className={styles.lecciones}>
        {listo
          ? lecciones.map((l) => (
              <li key={l.id}>
                <Link to={`/recorrido/${l.id}/1`}>{l.titulo}</Link>
              </li>
            ))
          : bloque.plan.map((tema) => <li key={tema}>{tema}</li>)}
      </ul>
    </li>
  );
}
