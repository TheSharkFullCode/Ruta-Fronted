import { Link } from 'react-router-dom';
import { useMarca } from '../../hooks/useCurso.js';
import Pieza from '../ui/Pieza.jsx';
import MenuMovil from './MenuMovil.jsx';
import Navegacion from './Navegacion.jsx';
import ProgresoCabecera from './ProgresoCabecera.jsx';
import styles from './Cabecera.module.css';

/** Cabecera fija de cristal: marca, menú y tu progreso total */
export default function Cabecera() {
  const { nombre, curso } = useMarca();
  return (
    <header className={styles.cabecera}>
      <div className={`contenedor ${styles.fila}`}>
        <Link to="/" className={styles.marca}>
          <Pieza nombre="tiburon" tam="sm" decorativa />
          <span className={styles.nombre}>
            {nombre} <small className="texto-grad">{curso}</small>
          </span>
        </Link>
        <Navegacion />
        <div className={styles.extras}>
          <ProgresoCabecera />
          <MenuMovil />
        </div>
      </div>
    </header>
  );
}
