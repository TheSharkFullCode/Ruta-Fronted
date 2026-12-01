import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import { useProgreso } from '../../hooks/useProgreso.js';
import { progresoEjercicios } from '../../utils/ejercicios.js';
import styles from './Ejercicios.module.css';

/** Dos barras: los ejercicios hechos del bloque y de todo el curso */
export default function BarrasEjercicios({ bloque, lecciones, todas }) {
  const { hechos } = useProgreso();
  const deBloque = progresoEjercicios(lecciones, hechos);
  const total = progresoEjercicios(todas, hechos);
  return (
    <div className={styles.barras}>
      <div>
        <p>
          {bloque.titulo}: <b>{deBloque.hechos} de {deBloque.total}</b> ejercicios
        </p>
        <BarraProgreso valor={deBloque.porcentaje} color={bloque.color} etiqueta={`Ejercicios de ${bloque.titulo}`} cumplida={deBloque.porcentaje === 100} />
      </div>
      <div>
        <p>
          Todo el curso: <b>{total.hechos} de {total.total}</b> ejercicios
        </p>
        <BarraProgreso valor={total.porcentaje} etiqueta="Ejercicios de todo el curso" />
      </div>
    </div>
  );
}
