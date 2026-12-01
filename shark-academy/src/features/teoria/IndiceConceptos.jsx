import styles from './Teoria.module.css';

/** Índice del bloque: cada lección con sus conceptos como enlaces para saltar */
export default function IndiceConceptos({ lecciones }) {
  return (
    <nav className={styles.indice} aria-label="Conceptos del bloque">
      {lecciones.map((l) => (
        <div key={l.id}>
          <a href={`#${l.id}`} className={styles.indiceLeccion}>
            {l.titulo}
          </a>
          <ul>
            {l.teoria.map((c, i) => (
              <li key={c.concepto}>
                <a href={`#${l.id}-${i}`}>{c.concepto}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
