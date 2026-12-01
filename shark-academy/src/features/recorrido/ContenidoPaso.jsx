import Concepto from '../../components/curso/Concepto.jsx';
import Demo from '../../components/curso/Demo.jsx';
import Ejemplo from '../../components/curso/Ejemplo.jsx';
import Ejercicio from '../../components/curso/Ejercicio.jsx';
import { useProgreso } from '../../hooks/useProgreso.js';
import styles from './Recorrido.module.css';

const TIPO = { teoria: '📖 Teoría', ejemplo: '💡 Ejemplo', demo: '🧪 Demo en vivo', ejercicio: '✍️ Práctica' };

/** Lo que se ve en cada paso según su tipo */
export default function ContenidoPaso({ leccion, paso, total }) {
  const { hechos } = useProgreso();
  return (
    <>
      <p className={styles.etiquetaPaso}>
        {TIPO[paso.tipo]} · paso {paso.numero} de {total}
      </p>
      <h2 id="titulo-paso" className={styles.tituloPaso}>
        {paso.titulo}
      </h2>
      {paso.tipo === 'teoria' && <Concepto concepto={leccion.teoria[paso.indice]} titulo={false} />}
      {paso.tipo === 'ejemplo' && <Ejemplo ejemplo={leccion.ejemplo} titulo={false} />}
      {paso.tipo === 'demo' && <Demo demo={leccion.demo} />}
      {paso.tipo === 'ejercicio' && <Ejercicio ejercicio={paso.ejercicio} hecho={hechos[paso.clave]} titulo={false} />}
    </>
  );
}
