import Pantalla from '../../components/ui/Pantalla.jsx';
import Pestanas from '../../components/ui/Pestanas.jsx';
import { useBloqueActivo } from '../../hooks/useBloqueActivo.js';
import IndiceConceptos from './IndiceConceptos.jsx';
import LeccionTeoria from './LeccionTeoria.jsx';
import styles from './Teoria.module.css';

/** Toda la teoría reunida: cada concepto, su ejemplo y su demo, bloque a bloque */
export default function TeoriaPage() {
  const { bloque, disponibles, lecciones, elegir } = useBloqueActivo();
  return (
    <Pantalla antetitulo="Toda la teoría" titulo="Cada concepto," destacado="en un solo lugar" entradilla="Para repasar o consultar: elige un bloque y lee sus conceptos, ejemplos y demos de seguido.">
      <div className={styles.barra}>
        <Pestanas opciones={disponibles.map((b) => ({ id: b.id, texto: b.titulo }))} activa={bloque.id} alCambiar={elegir} etiqueta="Bloques" />
      </div>
      <div className={styles.contenido} data-color={bloque.color}>
        <IndiceConceptos lecciones={lecciones} />
        {lecciones.map((l) => (
          <LeccionTeoria key={l.id} leccion={l} />
        ))}
      </div>
    </Pantalla>
  );
}
