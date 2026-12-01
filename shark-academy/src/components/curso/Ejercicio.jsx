import BloqueCodigo from '../ui/BloqueCodigo.jsx';
import TextoRico from '../ui/TextoRico.jsx';
import GuiaPasos from './GuiaPasos.jsx';
import styles from './Ejercicio.module.css';

/** Un ejercicio completo: enunciado, guía de tareas paso a paso, pista y solución */
export default function Ejercicio({ ejercicio, hecho, alAlternar, titulo = true }) {
  const esReto = ejercicio.tipo === 'reto';
  return (
    <article className={`${styles.ejercicio} ${hecho ? styles.hecho : ''}`}>
      <header className={styles.cabeza}>
        <span className={esReto ? styles.reto : styles.practica}>{esReto ? '🏆 Reto' : '✍️ Práctica'}</span>
        {titulo && <h3>{ejercicio.titulo}</h3>}
        {hecho && <span className={styles.ok}>✓ Hecho</span>}
      </header>
      <TextoRico texto={ejercicio.enunciado} />
      <GuiaPasos pasos={ejercicio.pasos} />
      <details className={styles.desplegable}>
        <summary>💡 Necesito una pista</summary>
        <TextoRico texto={ejercicio.pista} />
      </details>
      <details className={styles.desplegable}>
        <summary>👀 Ver la solución</summary>
        <BloqueCodigo codigo={ejercicio.solucion} />
      </details>
      {alAlternar && (
        <button type="button" className={`boton boton--peque ${hecho ? 'boton--secundario' : 'boton--primario'}`} onClick={alAlternar}>
          {hecho ? '↺ Desmarcar' : '✓ Marcar como hecho'}
        </button>
      )}
    </article>
  );
}
