import { NavLink } from 'react-router-dom';
import { useProgreso } from '../../hooks/useProgreso.js';
import styles from './Recorrido.module.css';

const ICONO = { teoria: '📖', ejemplo: '💡', demo: '🧪', ejercicio: '✍️' };

/** Índice de la lección: todos sus pasos, con ✓ en los hechos y el actual resaltado */
export default function IndicePasos({ leccion, pasos, actual }) {
  const { hechos } = useProgreso();
  return (
    <nav className={styles.indice} aria-label={`Pasos de ${leccion.titulo}`}>
      <ol>
        {pasos.map((p) => (
          <li key={p.clave}>
            <NavLink
              to={`/recorrido/${leccion.id}/${p.numero}`}
              className={`${styles.enlacePaso} ${hechos[p.clave] ? styles.hechoPaso : ''}`}
              aria-current={p.numero === actual ? 'step' : undefined}
            >
              <span aria-hidden="true">{hechos[p.clave] ? '✓' : ICONO[p.tipo]}</span>
              {p.titulo}
            </NavLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
