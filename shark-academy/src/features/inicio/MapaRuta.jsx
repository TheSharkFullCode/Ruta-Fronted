import { useBloques } from '../../hooks/useCurso.js';
import TarjetaBloque from './TarjetaBloque.jsx';
import styles from './Inicio.module.css';

/** El mapa de la ruta: los 7 bloques en orden, de la terminal a Firebase */
export default function MapaRuta() {
  const bloques = useBloques();
  return (
    <section aria-labelledby="mapa">
      <h2 id="mapa" className={styles.seccion}>
        El mapa de la <span className="texto-grad">ruta</span>
      </h2>
      <ol className={styles.mapa}>
        {bloques.map((bloque, i) => (
          <TarjetaBloque key={bloque.id} bloque={bloque} numero={i + 1} />
        ))}
      </ol>
    </section>
  );
}
