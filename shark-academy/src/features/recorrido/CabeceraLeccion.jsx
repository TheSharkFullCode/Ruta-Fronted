import { Link } from 'react-router-dom';
import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useLecciones } from '../../hooks/useCurso.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { progreso } from '../../utils/recorrido.js';
import styles from './Recorrido.module.css';

/** Arriba de cada lección: bloque, título, objetivo y tus dos barras (lección y curso) */
export default function CabeceraLeccion({ leccion, bloque }) {
  const { hechos } = useProgreso();
  const deLeccion = progreso([leccion], hechos);
  const delCurso = progreso(useLecciones(), hechos);

  return (
    <header className={styles.cabecera}>
      <Pieza nombre={leccion.pieza} tam="lg" estilo="burbuja" color={bloque.color} decorativa />
      <div className={styles.textoCabecera}>
        <p className="antetitulo">
          <Link to="/">Ruta</Link> · {bloque.titulo}
        </p>
        <h1 className={styles.titulo}>{leccion.titulo}</h1>
        <p className="nota">🎯 {leccion.objetivo}</p>
      </div>
      <div className={styles.barras}>
        <span>Esta lección · <b>{deLeccion.porcentaje} %</b></span>
        <BarraProgreso valor={deLeccion.porcentaje} color={bloque.color} etiqueta="Progreso de la lección" cumplida={deLeccion.porcentaje === 100} />
        <span>Todo el curso · <b>{delCurso.porcentaje} %</b></span>
        <BarraProgreso valor={delCurso.porcentaje} etiqueta="Progreso del curso" />
      </div>
    </header>
  );
}
