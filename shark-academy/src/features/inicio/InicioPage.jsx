import Heroe from './Heroe.jsx';
import ComoFunciona from './ComoFunciona.jsx';
import MapaRuta from './MapaRuta.jsx';
import styles from './Inicio.module.css';

/** Portada de la academia: presentación, cómo se estudia y el mapa de la ruta */
export default function InicioPage() {
  return (
    <div className={`contenedor aparecer ${styles.inicio}`}>
      <Heroe />
      <ComoFunciona />
      <MapaRuta />
    </div>
  );
}
