import { Link } from 'react-router-dom';
import Pieza from '../components/ui/Pieza.jsx';
import styles from './NoEncontrada.module.css';

/** Página 404 */
export default function NoEncontrada() {
  return (
    <div className={`contenedor aparecer ${styles.pagina}`}>
      <Pieza nombre="tiburon" tam="xl" flotar decorativa />
      <h1 className={styles.titulo}>
        Esta página <span className="texto-grad">no existe</span>
      </h1>
      <p className="nota">El tiburón ha buscado por todo el océano y no la encuentra.</p>
      <Link to="/" className="boton boton--accion">
        Volver al inicio
      </Link>
    </div>
  );
}
