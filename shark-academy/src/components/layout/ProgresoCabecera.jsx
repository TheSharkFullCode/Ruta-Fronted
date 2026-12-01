import { Link } from 'react-router-dom';
import { useLecciones } from '../../hooks/useCurso.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { progreso } from '../../utils/recorrido.js';
import styles from './ProgresoCabecera.module.css';

/** Tu % total del curso, siempre a la vista. Al pulsarlo, vuelves a donde lo dejaste */
export default function ProgresoCabecera() {
  const { hechos } = useProgreso();
  const { porcentaje } = progreso(useLecciones(), hechos);
  return (
    <Link to="/recorrido" className={styles.pildora} aria-label={`Llevas el ${porcentaje} % del curso. Continuar`}>
      <span className={styles.barra} aria-hidden="true">
        <span style={{ inlineSize: `${porcentaje}%` }} />
      </span>
      <strong>{porcentaje} %</strong>
    </Link>
  );
}
