import { Link, useNavigate } from 'react-router-dom';
import { useFlechasTeclado } from '../../hooks/useFlechasTeclado.js';
import { useProgreso } from '../../hooks/useProgreso.js';
import { rutaPaso } from '../../utils/recorrido.js';
import styles from './Recorrido.module.css';

/** Atrás y Siguiente. Al avanzar, el paso cuenta como hecho y tu barra sube */
export default function NavegacionPaso({ paso, anterior, siguiente }) {
  const { hechos, marcar } = useProgreso();
  const navegar = useNavigate();
  const hecho = hechos[paso.clave];
  const esEjercicio = paso.tipo === 'ejercicio';
  useFlechasTeclado(anterior && rutaPaso(anterior), siguiente && rutaPaso(siguiente));

  const avanzar = () => {
    marcar(paso.clave);
    navegar(siguiente ? rutaPaso(siguiente) : '/');
  };

  let texto = esEjercicio && !hecho ? '✓ Lo he hecho, siguiente →' : 'Entendido, siguiente →';
  if (!siguiente) texto = '🏆 Terminar la ruta';

  return (
    <nav className={styles.navegacion} aria-label="Pasos del recorrido">
      {anterior ? (
        <Link to={rutaPaso(anterior)} className="boton boton--secundario">
          ← Atrás
        </Link>
      ) : (
        <span />
      )}
      <div className={styles.derecha}>
        {esEjercicio && !hecho && siguiente && (
          <Link to={rutaPaso(siguiente)} className={styles.saltar}>
            Saltar por ahora
          </Link>
        )}
        <button type="button" className="boton boton--accion" onClick={avanzar}>
          {texto}
        </button>
      </div>
    </nav>
  );
}
