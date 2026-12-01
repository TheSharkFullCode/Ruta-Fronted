import Ejercicio from '../../components/curso/Ejercicio.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useProgreso } from '../../hooks/useProgreso.js';
import { filtrarEjercicios } from '../../utils/ejercicios.js';
import { claveEjercicio } from '../../utils/recorrido.js';
import styles from './Ejercicios.module.css';

/** Los ejercicios de una lección, filtrados, cada uno con su botón de hecho */
export default function LeccionEjercicios({ leccion, filtro }) {
  const { hechos, alternar } = useProgreso();
  const lista = filtrarEjercicios(leccion.ejercicios, filtro, hechos);
  if (lista.length === 0) return null;
  return (
    <section className={styles.leccion} aria-labelledby={`e-${leccion.id}`}>
      <h2 id={`e-${leccion.id}`} className={styles.titulo}>
        <Pieza nombre={leccion.pieza} tam="sm" decorativa /> {leccion.titulo}
      </h2>
      <div className={styles.lista}>
        {lista.map((e) => (
          <Ejercicio key={e.id} ejercicio={e} hecho={Boolean(hechos[claveEjercicio(e.id)])} alAlternar={() => alternar(claveEjercicio(e.id))} />
        ))}
      </div>
    </section>
  );
}
