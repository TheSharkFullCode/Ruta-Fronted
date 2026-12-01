import styles from './TerminalDemo.module.css';

/** Las misiones de la terminal: hechas, la actual y las que faltan */
export default function Misiones({ misiones, actual, alReiniciar }) {
  const terminada = actual >= misiones.length;
  return (
    <div className={styles.misiones}>
      <p className={styles.tituloMisiones}>
        🎯 Misiones <span>{Math.min(actual, misiones.length)}/{misiones.length}</span>
      </p>
      <ol>
        {misiones.map((m, i) => (
          <li key={m.pide} className={i < actual ? styles.cumplida : i === actual ? styles.actual : ''}>
            {i < actual ? '✓' : i === actual ? '▶' : '·'} {m.pide}
          </li>
        ))}
      </ol>
      {terminada && <p className={styles.bravo}>🏆 ¡Todas las misiones cumplidas!</p>}
      <button type="button" className="boton boton--secundario boton--peque" onClick={alReiniciar}>
        ↺ Empezar de nuevo
      </button>
    </div>
  );
}
