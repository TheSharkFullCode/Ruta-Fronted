import { Link } from 'react-router-dom';
import Concepto from '../../components/curso/Concepto.jsx';
import Demo from '../../components/curso/Demo.jsx';
import Ejemplo from '../../components/curso/Ejemplo.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import styles from './Teoria.module.css';

/** Una lección entera para leer de seguido: conceptos, ejemplo y demo */
export default function LeccionTeoria({ leccion }) {
  return (
    <section id={leccion.id} className={styles.leccion} aria-labelledby={`t-${leccion.id}`}>
      <header className={styles.cabeza}>
        <Pieza nombre={leccion.pieza} tam="md" decorativa />
        <div>
          <h2 id={`t-${leccion.id}`}>{leccion.titulo}</h2>
          <p className="nota">🎯 {leccion.objetivo}</p>
        </div>
        <Link to={`/recorrido/${leccion.id}/1`} className="boton boton--secundario boton--peque">
          Estudiarla paso a paso →
        </Link>
      </header>
      {leccion.teoria.map((c, i) => (
        <div key={c.concepto} id={`${leccion.id}-${i}`} className={styles.bloqueConcepto}>
          <Concepto concepto={c} />
        </div>
      ))}
      <Ejemplo ejemplo={leccion.ejemplo} />
      {leccion.demo && <Demo demo={leccion.demo} />}
    </section>
  );
}
