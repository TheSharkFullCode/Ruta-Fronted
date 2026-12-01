import { Link } from 'react-router-dom';
import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useLecciones, useMarca } from '../../hooks/useCurso.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { progreso } from '../../utils/recorrido.js';
import styles from './Inicio.module.css';

/** La presentación: qué es la academia, tu progreso y el botón para empezar o continuar */
export default function Heroe() {
  const { nombre, curso, lema } = useMarca();
  const { hechos } = useProgreso();
  const total = progreso(useLecciones(), hechos);
  const empezado = total.hechos > 0;

  return (
    <section className={styles.heroe}>
      <div className={styles.textoHeroe}>
        <p className="antetitulo">{nombre}</p>
        <h1 className={styles.titulo}>
          Tu <span className="texto-grad">{curso}</span>
        </h1>
        <p className={styles.lema}>{lema} Teoría sencilla, demos en vivo y ejercicios guiados para practicar de verdad.</p>
        <div className={styles.progreso}>
          <BarraProgreso valor={total.porcentaje} etiqueta="Progreso del curso" />
          <span className="nota">
            <b>{total.porcentaje} %</b> del curso · {total.hechos} de {total.total} pasos
          </span>
        </div>
        <div className={styles.acciones}>
          <Link to="/recorrido" className="boton boton--accion">
            {empezado ? '▶ Continuar donde lo dejé' : '🚀 Empezar el recorrido'}
          </Link>
          <Link to="/teoria" className="boton boton--secundario">📖 Toda la teoría</Link>
          <Link to="/ejercicios" className="boton boton--secundario">✍️ Solo ejercicios</Link>
        </div>
      </div>
      <Pieza nombre="tiburon" tam="xl" estilo="burbuja" color="azul" flotar decorativa />
    </section>
  );
}
